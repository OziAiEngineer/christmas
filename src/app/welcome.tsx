import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useEffect, useState, type ReactNode } from 'react';
import { BackHandler, I18nManager, Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import { GestureDetector, usePanGesture } from 'react-native-gesture-handler';
import Animated, { FadeIn } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle, Path } from 'react-native-svg';
import { NativeStrip } from '../components/ads';
import { perforated, Postmark, Stamp } from '../components/stamp';
import { Button, tick, Txt } from '../components/ui';
import { TEMPLATES } from '../data/art';
import { LAND } from '../data/land';
import { T } from '../lib/lang';
import { STOPS } from '../lib/sleigh';
import { setState } from '../lib/store';
import { C, GUTTER, MAX_W } from '../theme';

const PAGES = T.welcome.pages;
const SHAPE = 4 / 3; // the stamps stand upright

/** Three stamps that say what the app does. The button sits above the picture, because an ad may never be next to a "Next" button. */
export default function Welcome() {
  const [page, setPage] = useState(0);
  const [room, setRoom] = useState({ w: 0, h: 0 });
  const { top } = useSafeAreaInsets();
  const short = useWindowDimensions().height < 800; // a smaller title there, so that the picture keeps its size
  const last = page === PAGES.length - 1;

  const done = () => { setState({ welcomed: true }); router.replace('/'); };
  const next = () => { tick(); if (last) done(); else setPage(page + 1); };
  const back = () => { if (page) setPage(page - 1); else router.replace('/language'); };
  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => { back(); return true; });
    return () => sub.remove();
  });
  const swipe = usePanGesture({
    runOnJS: true, activeOffsetX: [-24, 24],
    onDeactivate: (e) => {
      const on = I18nManager.isRTL ? e.translationX : -e.translationX;
      if (on > 48 && !last) next();
      else if (on < -48 && page) back();
    },
  });

  // The largest stamp that fits, with room for the tilt.
  const h = Math.min(room.h - 32, (room.w - 64) * SHAPE, 640), w = h / SHAPE;
  return (
    <View style={{ flex: 1, backgroundColor: C.page, paddingTop: top + 8 }}>
      <GestureDetector gesture={swipe}>
        <View style={[s.column, { flex: 1 }]} collapsable={false}>
          <View style={s.head}>
            <View style={{ flexDirection: 'row', gap: 6 }} accessible accessibilityRole="text" accessibilityLabel={T.welcome.step(page + 1, PAGES.length)}>
              {PAGES.map((p, i) => <Svg key={p.title} width={21} height={28}><Path d={perforated(21, 28, 7, 1.6)} fill={i <= page ? C.red : '#CBD5E1'} /></Svg>)}
            </View>
            {!last && <Pressable accessibilityRole="button" onPress={done} style={({ pressed }) => [s.skip, pressed && { opacity: 0.6 }]}><Txt v="label" color={C.ink2}>{T.welcome.skip}</Txt></Pressable>}
          </View>
          <Animated.View key={page} entering={FadeIn.duration(220)} style={{ flex: 1 }}>
            <Txt v="hero" style={[{ marginTop: 8 }, short && { fontSize: 28, lineHeight: 33 }]}>{PAGES[page].title}</Txt>
            <Txt style={{ marginTop: 12 }}>{PAGES[page].text}</Txt>
            <Button label={last ? T.welcome.start : T.welcome.next} onPress={next} style={{ alignSelf: 'flex-start', minWidth: 160, marginTop: 20 }} />
            <View style={s.room} onLayout={(e) => setRoom({ w: e.nativeEvent.layout.width, h: e.nativeEvent.layout.height })} importantForAccessibility="no-hide-descendants">
              {h > 100 && [<Call key="call" w={w} h={h} />, <Cards key="cards" w={w} h={h} />, <Sleigh key="sleigh" w={w} h={h} />][page]}
            </View>
          </Animated.View>
        </View>
      </GestureDetector>
      <NativeStrip />
    </View>
  );
}

type Size = { w: number; h: number };
const art = (id: string) => TEMPLATES.find((t) => t.id === id)!.src;
const Posted = ({ w, h, tilt, ink, children }: Size & { tilt: string; ink?: string; children: ReactNode }) => (
  <View style={{ transform: [{ rotate: tilt }] }}>
    <Stamp width={w} height={h} margin={Math.round(w / 22) + 4}>{children}</Stamp>
    <View style={{ position: 'absolute', right: -w * 0.16, top: -w * 0.02 }}><Postmark size={w * 0.34} date={new Date()} color={ink} opacity={0.85} /></View>
  </View>
);

const Call = ({ w, h }: Size) => (
  <Posted w={w} h={h} tilt="-3deg">
    <View style={{ flex: 1, backgroundColor: '#AED7D5' }}>
      <Image source={require('../../assets/art/letter/03.webp')} style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '42%' }} contentFit="cover" contentPosition="bottom" />
      <Image source={require('../../assets/art/santa.webp')} style={{ position: 'absolute', left: '8%', right: '8%', top: '20%', bottom: '8%' }} contentFit="contain" />
    </View>
  </Posted>
);

const Cards = ({ w, h }: Size) => (
  <View style={{ width: w * 1.16, height: h }}>
    <View style={{ position: 'absolute', left: 0, bottom: 0, transform: [{ rotate: '-7deg' }] }}>
      <Stamp width={w * 0.72} height={h * 0.72} margin={10}><Image source={art('frame-14')} style={{ flex: 1, backgroundColor: '#C9D6E3' }} contentFit="cover" /></Stamp>
    </View>
    <View style={{ position: 'absolute', right: 0, top: 0 }}>
      <Posted w={w * 0.72} h={h * 0.72} tilt="5deg"><Image source={art('face-02')} style={{ flex: 1, backgroundColor: '#C9D6E3' }} contentFit="cover" /></Posted>
    </View>
  </View>
);

/** Part of the real map, from the Atlantic to India, with the route so far. */
const EAST = STOPS.slice(10, 32);
const Sleigh = ({ w, h }: Size) => (
  <Posted w={w} h={h} tilt="3deg" ink="#8593AD">
    <View style={{ flex: 1, backgroundColor: C.night, direction: 'ltr' }}>
      <Svg width="100%" height="100%" viewBox="150 8 90 120" preserveAspectRatio="xMidYMid slice">
        <Path d={LAND} fill="#24345C" />
        <Path d={'M' + EAST.map((p) => `${p.lon + 180} ${90 - p.lat}`).join('L')} stroke={C.lamp} strokeWidth={0.6} opacity={0.8} fill="none" />
        {STOPS.map((p) => <Circle key={p.name} cx={p.lon + 180} cy={90 - p.lat} r={1.1} fill={EAST.includes(p) ? C.lamp : '#6E80A8'} />)}
      </Svg>
      <Image source={require('../../assets/art/santa-pin.webp')} style={{ position: 'absolute', left: '11%', top: '3%', width: '30%', height: '21%' /* its tip is on Dublin, the last stop drawn */ }} contentFit="contain" contentPosition="bottom" />
    </View>
  </Posted>
);

const s = StyleSheet.create({
  column: { width: '100%', maxWidth: MAX_W, alignSelf: 'center', paddingHorizontal: GUTTER },
  head: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: 48 },
  skip: { minHeight: 48, minWidth: 48, paddingHorizontal: 12, marginRight: -12, justifyContent: 'center', alignItems: 'flex-end' },
  room: { flex: 1, minHeight: 120, marginVertical: 12, alignItems: 'center', justifyContent: 'center' },
});
