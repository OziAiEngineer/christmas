import { Image } from 'expo-image';
import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, ScrollView, Share, StyleSheet, useWindowDimensions, View, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Postmark, Stamp } from '../../components/stamp';
import { Button, Icon, IconButton, Txt } from '../../components/ui';
import { TEMPLATES } from '../../data/art';
import { ALL_WISHES } from '../../data/wishes';
import { duration, pickOfDay, untilChristmas } from '../../lib/christmas';
import { sleighAt } from '../../lib/sleigh';
import { C, F, GUTTER, MAX_W, R } from '../../theme';

const art = (id: string) => TEMPLATES.find((t) => t.id === id)!.src;

/** Re-renders at the top of every minute. */
function useMinute() {
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = setTimeout(() => setNow(new Date()), 60_000 - (Date.now() % 60_000));
    return () => clearTimeout(t);
  }, [now]);
  return now;
}

export default function PostOffice() {
  const now = useMinute();
  const { top } = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const left = untilChristmas(now);
  const sleigh = sleighAt(now.getTime());
  const wish = pickOfDay(ALL_WISHES, now);
  // Extra sky, so the reindeer fly under the title and not through it.
  const sky = Math.max(28, width * 0.08);
  const side = Math.max(0, (width - MAX_W) / 2) + GUTTER;
  const sceneH = Math.min(width, MAX_W) * (1040 / 1080) + top + sky;
  return (
    <ScrollView style={{ flex: 1, backgroundColor: C.page }} contentContainerStyle={{ paddingBottom: 32 }}>
      <View style={{ height: sceneH, backgroundColor: '#AED7D5' }}>
        <Image source={require('../../../assets/art/home.webp')} style={{ position: 'absolute', left: 0, right: 0, top: top + sky, bottom: 0 }} contentFit="cover" accessible={false} />
        <View style={[s.top, { paddingTop: top + 8 }]}>
          <Txt v="heading" style={{ flex: 1 }}>Sleigh Post</Txt>
          <IconButton name="settings" label="Settings" onPress={() => router.push('/settings')} />
        </View>
        <View style={[s.count, { left: side + 4, right: side }]} accessible accessibilityLabel={left.isDay ? 'Merry Christmas' : `${left.days} days and ${left.hours} hours until Christmas`}>
          <View style={{ transform: [{ rotate: '-4deg' }] }}>
            <Stamp width={132} height={156} margin={9}>
              <View style={s.stampFace}>
                <Txt maxFontSizeMultiplier={1} style={s.number}>{left.isDay ? 25 : left.days}</Txt>
                <Txt maxFontSizeMultiplier={1} v="label" color={C.onRed}>{left.isDay ? 'December' : left.days === 1 ? 'day' : 'days'}</Txt>
              </View>
            </Stamp>
            <View style={s.postmark}><Postmark size={72} date={now} /></View>
          </View>
          <View style={{ flex: 1, paddingTop: 56 }}>
            <Txt v="title" style={{ fontSize: 22 }}>{left.isDay ? 'Merry Christmas' : 'until Christmas'}</Txt>
            {!left.isDay && <Txt v="body" color={C.ink}>and {left.hours} h {left.minutes} min</Txt>}
          </View>
        </View>
      </View>

      <View style={s.column}>
        <Tile label="Make a photo card" onPress={() => router.navigate('/make')} style={{ height: 168 }}>
          <View style={{ padding: 20, maxWidth: '54%', gap: 4 }}>
            <Txt v="title" accessibilityRole="text">Make a photo card</Txt>
            <Txt v="small">Pop a face into a frame, then add stickers and a message</Txt>
          </View>
          {(['frame-14', 'face-02'] as const).map((id, i) => (
            <View key={id} style={{ position: 'absolute', right: 20 + (1 - i) * 48, top: 24, transform: [{ rotate: i ? '7deg' : '-7deg' }] }}>
              <Stamp width={90} height={118} margin={6}><Image source={art(id)} style={{ flex: 1, backgroundColor: '#C9D6E3' }} contentFit="cover" /></Stamp>
            </View>
          ))}
        </Tile>

        <View style={{ flexDirection: 'row', gap: 12 }}>
          <Tile label="Write to Santa" onPress={() => router.navigate({ pathname: '/make', params: { kind: 'letter' } })} style={{ flex: 1, height: 196 }}>
            <Txt v="heading" accessibilityRole="text" style={{ padding: 16 }}>Write to Santa</Txt>
            <View style={s.paper}>
              <Image source={art('letter-18')} style={StyleSheet.absoluteFill} contentFit="cover" contentPosition="top" />
              <Txt v="hand" maxFontSizeMultiplier={1} numberOfLines={1} style={{ fontSize: 17, marginTop: 28, marginLeft: 14 }}>Dear Santa,</Txt>
            </View>
          </Tile>
          <Tile label="Get a call from Santa" onPress={() => router.push('/call')} style={{ flex: 1, height: 196 }}>
            <Txt v="heading" accessibilityRole="text" style={{ padding: 16 }}>Get a call from Santa</Txt>
            <Image source={require('../../../assets/art/santa.webp')} style={s.santa} contentFit="contain" />
          </Tile>
        </View>

        <Tile label="Follow the sleigh" onPress={() => router.push('/tracker')} style={{ backgroundColor: C.night, flexDirection: 'row', alignItems: 'center', padding: 20, gap: 16 }}>
          <Image source={require('../../../assets/art/santa-pin.webp')} style={{ width: 52, height: 60 }} contentFit="contain" />
          <View style={{ flex: 1, gap: 2 }}>
            <Txt v="heading" accessibilityRole="text" color={C.onNight}>{sleigh.phase === 'home' ? 'The sleigh is at home' : `On the way to ${sleigh.next?.name ?? 'the North Pole'}`}</Txt>
            <Txt v="small" color={C.onNight2}>{sleigh.phase === 'home' ? `Take-off in ${duration(sleigh.leavesAt - now.getTime())}` : `Landing in ${duration(sleigh.nextAt - now.getTime())}`}</Txt>
          </View>
          <Icon name="chevron-right" color={C.onNight2} />
        </Tile>

        <View style={{ paddingTop: 28, gap: 16 }}>
          <Txt v="heading">Wish of the day</Txt>
          <Txt v="hand" style={{ fontSize: 32, lineHeight: 38 }}>{wish}</Txt>
          <View style={{ flexDirection: 'row', gap: 12 }}>
            <Button label="Put it on a card" icon="palette" tone="quiet" style={{ flex: 1 }} onPress={() => router.push({ pathname: '/editor', params: { template: 'card-04', text: wish } })} />
            <IconButton name="share-3" label="Share this wish" bg={C.raised} onPress={() => Share.share({ message: wish })} />
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

function Tile({ label, onPress, style, children }: { label: string; onPress: () => void; style?: ViewStyle; children: React.ReactNode }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress} style={({ pressed }) => [s.tile, style, pressed && { opacity: 0.85 }]}>{children}</Pressable>
  );
}

const s = StyleSheet.create({
  top: { flexDirection: 'row', alignItems: 'center', paddingLeft: GUTTER, paddingRight: 8, width: '100%', maxWidth: MAX_W, alignSelf: 'center' },
  count: { position: 'absolute', bottom: '31%', flexDirection: 'row', gap: 20 },
  stampFace: { flex: 1, backgroundColor: C.red, alignItems: 'center', justifyContent: 'center' },
  number: { fontFamily: F.display, fontSize: 72, lineHeight: 76, color: C.onRed },
  postmark: { position: 'absolute', left: 90, top: 114 },
  column: { width: '100%', maxWidth: MAX_W, alignSelf: 'center', paddingHorizontal: GUTTER, paddingTop: 20, gap: 12 },
  tile: { backgroundColor: C.card, borderRadius: R.card, overflow: 'hidden' },
  paper: { position: 'absolute', left: 28, right: 28, top: 72, height: 160, transform: [{ rotate: '-5deg' }] },
  santa: { position: 'absolute', right: 8, bottom: -14, width: 124, height: 124 },
});
