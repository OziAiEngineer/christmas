import { usePathname } from 'expo-router';
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react';
import { AppState, I18nManager, Image, Platform, useWindowDimensions, View } from 'react-native';
import mobileAds, {
  AdEventType, AdsConsent, AgeRestrictedTreatment, AppOpenAd, BannerAd, BannerAdSize, InterstitialAd, MaxAdContentRating,
  NativeAd, NativeAdChoicesPlacement, NativeAdView, NativeAsset, NativeAssetType, NativeMediaAspectRatio, NativeMediaView, TestIds,
} from 'react-native-google-mobile-ads';
import { SafeAreaInsetsContext, useSafeAreaInsets } from 'react-native-safe-area-context';
import app from '../../app.json';
import { bannerRoom, isComeback, mayInterrupt, opensRoom, reloadIn } from '../lib/ad-rules';
import { T } from '../lib/lang';
import { getState } from '../lib/store';
import { C, R } from '../theme';
import { ScreenEdges, Txt } from './ui';

const ACCOUNT = 'ca-app-pub-6596974448570811';
// Real ads switch on by themselves once app.json holds this account's App ID. Until then every ad is Google's sample.
const REAL = !__DEV__ && JSON.stringify(app).includes(`${ACCOUNT}~`);
const CALL = ['/ring', '/talk'], NIGHT = [...CALL, '/tracker'];
const NO_BANNER = ['/settings', '/language', '/welcome']; // no ad under these; the last two have a native ad of their own
const UNIT = {
  banner: REAL ? `${ACCOUNT}/4698111997` : TestIds.BANNER,
  native: REAL ? `${ACCOUNT}/1169930527` : TestIds.NATIVE,
  interstitial: REAL ? `${ACCOUNT}/3384709522` : TestIds.INTERSTITIAL,
  appOpen: REAL ? `${ACCOUNT}/4701660626` : TestIds.APP_OPEN,
};

/** `strip` is the room for the ad under the screens. It closes when no banner comes to stand in for a native ad. `tall` is the banner's own height, once known. */
let state: { on: boolean; strip: boolean; tall?: number } = { on: false, strip: Platform.OS === 'android' };
const listeners = new Set<() => void>();
const set = (change: Partial<typeof state>) => { state = { ...state, ...change }; listeners.forEach((l) => l()); };
const useAds = () => useSyncExternalStore((l) => (listeners.add(l), () => void listeners.delete(l)), () => state);

let failedAt = 0;

/** Nothing waits for this. If it fails or hangs, as it may on a tablet without Google services, the app simply has no ads. */
async function startAds() {
  if (Platform.OS !== 'android' || state.on) return;
  const tooLong = setTimeout(() => { if (!state.on) set({ strip: false }); }, 15_000);
  try {
    await mobileAds().setRequestConfiguration({ ageRestrictedTreatment: AgeRestrictedTreatment.CHILD, maxAdContentRating: MaxAdContentRating.G });
    // With this tag Google never puts its consent screen in front of a child.
    await AdsConsent.gatherConsent({ tagForUnderAgeOfConsent: true }).catch(() => {});
    if (!(await AdsConsent.getConsentInfo()).canRequestAds) { set({ strip: false }); return; }
    await mobileAds().initialize();
    set({ on: true, strip: true });
    // The native ad on the first screens goes first. These two are not shown for 35 seconds anyway.
    setTimeout(() => { fetchAd('interstitial'); fetchAd('appOpen'); }, 12_000);
  } catch {
    set({ strip: false });
  } finally {
    clearTimeout(tooLong);
  }
}

// ---- full-screen ads
type Kind = 'interstitial' | 'appOpen';
const LIFE = { interstitial: 3_600_000, appOpen: 4 * 3_600_000 }; // Google stops paying for older ones
const held: Partial<Record<Kind, InterstitialAd | AppOpenAd>> = {};
const loadedAt = { interstitial: 0, appOpen: 0 };
let lastAd = Date.now(); // so the first 35 seconds are free of them too

const stale = (kind: Kind) => Date.now() - loadedAt[kind] > LIFE[kind];
function fetchAd(kind: Kind) {
  const old = held[kind];
  if (old && !(old.loaded && stale(kind))) { old.load(); return; } // does nothing while one is loading or waiting
  old?.destroy();
  const ad = kind === 'interstitial' ? InterstitialAd.createForAdRequest(UNIT.interstitial) : AppOpenAd.createForAdRequest(UNIT.appOpen);
  held[kind] = ad;
  ad.addAdEventListener(AdEventType.LOADED, () => { loadedAt[kind] = Date.now(); });
  ad.addAdEventListener(AdEventType.CLOSED, () => { lastAd = Date.now(); ad.load(); });
  ad.load();
}

/** Shows one if it is ready and allowed, and otherwise does nothing. Never wait for it. */
export function showAd(kind: Kind) {
  if (!state.on || AppState.currentState !== 'active') return;
  const ad = held[kind];
  if (!ad?.loaded || stale(kind)) { fetchAd(kind); return; }
  if (!mayInterrupt(Date.now(), lastAd, getState().call?.at)) return;
  lastAd = Date.now();
  ad.show().catch(() => {});
}

/**
 * As wide as the screen. Google opens it large by itself when it arrives and leaves a button that folds it down. That large part lies
 * over the app, so during Santa's calls the banner is a plain one: "Answer" and "Hang up" stay free.
 */
const FOLDS = { networkExtras: { collapsible: 'bottom' as const } };
function Banner({ plain }: { plain: boolean }) {
  const seen = useRef(false); // a failed refresh leaves the last banner standing
  return (
    <BannerAd unitId={UNIT.banner} size={BannerAdSize.LARGE_ANCHORED_ADAPTIVE_BANNER} requestOptions={plain ? undefined : FOLDS}
      onAdLoaded={({ height }) => { seen.current = true; set({ tall: height }); }}
      onAdFailedToLoad={() => { if (!seen.current) { failedAt = Date.now(); set({ strip: false }); } }} />
  );
}

/**
 * The native ad under the screens. After a minute it is changed for a new one, but only while it is on the screen and the app is open:
 * Google counts an ad asked for with the screen off as one that nobody saw. A failed reload leaves the ad that is up.
 */
function useFootAd(wanted: boolean) {
  const [ad, setAd] = useState<NativeAd | null>(); // null: none has come
  const askedAt = useRef(0); // kept while the ad is away, so going to Settings and back does not bring a new one sooner
  useEffect(() => () => ad?.destroy(), [ad]); // an ad is let go once the next one is up
  useEffect(() => {
    if (!wanted) return;
    let gone = false, asking = false, timer: ReturnType<typeof setTimeout> | undefined;
    const ask = () => {
      if (asking || AppState.currentState !== 'active') return; // asked again when the app is back
      asking = true;
      askNative().then(
        (a) => { if (gone) a.destroy(); else setAd(a); },
        () => { if (!gone) setAd((up) => up ?? null); },
      ).finally(() => {
        asking = false;
        askedAt.current = Date.now(); // counted from the answer, so every ad gets its whole minute on the screen
        if (!gone) wait();
      });
    };
    const wait = () => { clearTimeout(timer); timer = setTimeout(ask, reloadIn(Date.now(), askedAt.current)); };
    wait();
    const sub = AppState.addEventListener('change', (s) => { if (s === 'active') wait(); });
    return () => { gone = true; clearTimeout(timer); sub.remove(); };
  }, [wanted]);
  return ad;
}

/**
 * Wraps every screen: starts the ads, puts one ad under them all, and picks the moments for full-screen ones. The ad is a native one,
 * or the banner while no native ad comes. In Santa's calls it is always the plain banner, so no install button sits by "Hang up".
 */
export function AdFrame({ children }: { children: ReactNode }) {
  const path = usePathname();
  const here = useRef(path);
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const ads = useAds();
  const call = CALL.includes(path);
  const foot = !NO_BANNER.includes(path); // a screen with the ad under it
  const native = useFootAd(ads.on && foot && !call);
  const strip = foot && (ads.strip || (!call && !!native));
  useEffect(() => {
    if (opensRoom(here.current, path)) showAd('interstitial');
    here.current = path;
    if (failedAt && Date.now() - failedAt > 60_000) { failedAt = 0; set({ strip: true }); } // another try for the banner
  }, [path]);
  useEffect(() => {
    startAds();
    let left = Infinity;
    const sub = AppState.addEventListener('change', (s) => {
      if (s === 'background') left = Date.now();
      else if (s === 'active') {
        if (isComeback(Date.now() - left, here.current)) showAd('appOpen');
        left = Infinity;
      }
    });
    return () => sub.remove();
  }, []);

  const night = NIGHT.includes(path);
  const line = night ? C.nightLine : C.line;
  // The room is kept from the start, at the size of the ad that goes there, so nothing moves under a finger. A banner that stands in
  // for a native ad keeps the native ad's room, so that the screen does not jump when a native ad comes after all.
  const room = call ? (ads.tall ?? bannerRoom(width, height)) : stripTall(width);
  return (
    <ScreenEdges.Provider value={insets}>
      <SafeAreaInsetsContext.Provider value={strip ? { ...insets, bottom: 0 } : insets}>
        <View style={{ flex: 1 }}>{children}</View>
      </SafeAreaInsetsContext.Provider>
      {strip && (
        // Right under the tab bar, so the ad is its own layer: a tinted panel with a firm edge, nothing like the white bar above it.
        <View style={[{ height: (call ? 1 : AD_EDGE) + room + insets.bottom, backgroundColor: night ? C.night : C.page, borderTopWidth: 1, borderTopColor: line }, !call && AD_LAYER]}>
          {call ? ads.on && <Banner key="call" plain />
            : native ? <NativeBody ad={native} tall={room} />
            : native === null && ads.on && <Banner key="app" plain={false} />}
        </View>
      )}
    </ScreenEdges.Provider>
  );
}

const request = {
  startVideoMuted: true, aspectRatio: NativeMediaAspectRatio.LANDSCAPE,
  adChoicesPlacement: I18nManager.isRTL ? NativeAdChoicesPlacement.TOP_LEFT : NativeAdChoicesPlacement.TOP_RIGHT,
};
/** The shape of the ad's picture. Its room takes this shape, because Google forbids stretching a picture or cutting its height. */
const shape = (ad: NativeAd) => ad.mediaContent?.aspectRatio || 16 / 9;
const AdMark = () => <View style={{ backgroundColor: C.ink, borderRadius: 4, paddingHorizontal: 6 }}><Txt v="small" maxFontSizeMultiplier={1.2} color={C.card}>{T.ad}</Txt></View>;

/** Asked for but not shown yet. It passes from the language screen to the first pages, so nobody waits for the same ad twice. */
let spare: Promise<NativeAd> | undefined;
const askNative = () => NativeAd.createForAdRequest(UNIT.native, request);

/**
 * One native ad along the foot of the language screen and the first screens, where the banner is elsewhere. It fills its room from
 * edge to edge. The room is kept from the start, so the ad never lands under a finger, and given back if no ad comes. Keep buttons out
 * of its neighbourhood: AdMob does not want an ad next to a "Next" button.
 */
export function NativeStrip({ more = false }: { more?: boolean }) {
  const { on, strip } = useAds();
  const { bottom } = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const [ad, setAd] = useState<NativeAd | null>(); // null: none came
  useEffect(() => {
    if (!on) return;
    let gone = false, mine: NativeAd | undefined;
    const asked = spare ?? askNative();
    spare = undefined;
    asked.then((a) => {
      if (gone) return;
      setAd(mine = a);
      if (more) (spare = askNative()).catch(() => { spare = undefined; }); // the next screen has one too
    }, () => { if (gone) spare = undefined; else setAd(null); });
    return () => { gone = true; if (mine) mine.destroy(); else spare = asked; };
  }, [on, more]);
  if (ad === null || (!on && !strip)) return <View style={{ height: bottom }} />;

  const tall = stripTall(width);
  return (
    <View style={{ height: tall + AD_EDGE + bottom }}>
      {ad && <View style={AD_LAYER}><NativeBody ad={ad} tall={tall} /></View>}
    </View>
  );
}

/**
 * The ad under the screens is set apart as its own layer: a firm navy edge on top and a tinted panel, so that it never reads as part of
 * the white tab bar right above it. AdMob and the store rules ask that an ad can be told from the app at a glance, more so for children.
 */
const AD_TINT = C.raised, AD_EDGE = 2;
const AD_LAYER = { backgroundColor: AD_TINT, borderTopWidth: AD_EDGE, borderTopColor: 'rgba(20,33,61,0.35)' } as const;
/** The height of a native ad along the foot of a screen. Its picture needs 120 or more, or Google sends no video ads. */
const stripTall = (width: number) => (width >= 800 ? 200 : width >= 600 ? 160 : 144);

/** A native ad laid out as a strip: its picture at one end, the words and the button beside it. */
function NativeBody({ ad, tall }: { ad: NativeAd; tall: number }) {
  const { width } = useWindowDimensions();
  const roomy = width >= 600; // every Fire tablet. On a phone the text needs half of the width
  const size = roomy ? { fontSize: 18, lineHeight: 24 } : { fontSize: 15, lineHeight: 20 };
  return (
    <NativeAdView nativeAd={ad} style={{ width: '100%', height: tall, backgroundColor: AD_TINT }}>
      <View style={{ flex: 1, flexDirection: 'row' }}>
        <NativeMediaView resizeMode="contain" style={{ width: Math.max(120, Math.min(tall * shape(ad), width * (roomy ? 0.55 : 0.5))), height: tall, aspectRatio: undefined }} />
        <View style={{ flex: 1, gap: 4, padding: roomy ? 16 : 12 }}>
          <View style={{ flexDirection: 'row', gap: 8, alignItems: 'center', paddingRight: 24 /* Google's own ad mark sits in this corner */ }}>
            {/* Google's rules: the icon must be shown whenever the ad has one. */}
            {ad.icon && <NativeAsset assetType={NativeAssetType.ICON}><Image source={{ uri: ad.icon.url }} style={{ width: 28, height: 28, borderRadius: 6 }} /></NativeAsset>}
            <AdMark />
            {ad.advertiser && <NativeAsset assetType={NativeAssetType.ADVERTISER}><Txt v="small" maxFontSizeMultiplier={1.2} numberOfLines={1} style={{ flexShrink: 1 }}>{ad.advertiser}</Txt></NativeAsset>}
          </View>
          <NativeAsset assetType={NativeAssetType.HEADLINE}><Txt v="label" maxFontSizeMultiplier={1} numberOfLines={width >= 800 ? 1 : 2} style={size}>{ad.headline}</Txt></NativeAsset>
          {width >= 800 && !!ad.body && <NativeAsset assetType={NativeAssetType.BODY}><Txt v="small" maxFontSizeMultiplier={1.2} numberOfLines={2}>{ad.body}</Txt></NativeAsset>}
          {!!ad.callToAction && (
            <NativeAsset assetType={NativeAssetType.CALL_TO_ACTION}>
              <Txt v="label" maxFontSizeMultiplier={1} numberOfLines={1} style={{ ...size, marginTop: 'auto', backgroundColor: C.card, borderRadius: R.control, overflow: 'hidden', textAlign: 'center', paddingVertical: 10, paddingHorizontal: 12 }}>{ad.callToAction}</Txt>
            </NativeAsset>
          )}
        </View>
      </View>
    </NativeAdView>
  );
}
