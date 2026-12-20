import { router } from 'expo-router';
import { useEffect, useState } from 'react';
import { BackHandler, I18nManager, Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import { GestureDetector, usePanGesture } from 'react-native-gesture-handler';
import Animated, { FadeIn, useReducedMotion } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';
import { NativeStrip } from '../components/ads';
import { perforated } from '../components/stamp';
import { Button, tick, Txt } from '../components/ui';
import { Call, Cards, Sleigh } from '../components/welcome-art';
import { T } from '../lib/lang';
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
  // With reduced motion Reanimated skips the fade-in and leaves the page invisible, so the page simply appears.
  const still = useReducedMotion();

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
          <Animated.View key={page} entering={still ? undefined : FadeIn.duration(220)} style={{ flex: 1 }}>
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

const s = StyleSheet.create({
  column: { width: '100%', maxWidth: MAX_W, alignSelf: 'center', paddingHorizontal: GUTTER },
  head: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', minHeight: 48 },
  skip: { minHeight: 48, minWidth: 48, paddingHorizontal: 12, marginRight: -12, justifyContent: 'center', alignItems: 'flex-end' },
  room: { flex: 1, minHeight: 120, marginVertical: 12, alignItems: 'center', justifyContent: 'center' },
});
