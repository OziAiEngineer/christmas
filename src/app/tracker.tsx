import { Canvas, Circle, Group, Image, Path, Rect, Skia, useImage } from '@shopify/react-native-skia';
import { useEffect, useMemo, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { Easing, useDerivedValue, useSharedValue, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRedrawnCanvas } from '../components/artwork';
import { Bars, Button, IconButton, TopBar, Txt } from '../components/ui';
import { LAND } from '../data/land';
import { clock, dayOf, duration, stopName, T } from '../lib/lang';
import { flight, nearestStop, NORTH_POLE, sleighAt, STOPS } from '../lib/sleigh';
import { C, GUTTER, MAX_W, R } from '../theme';

const X = (lon: number) => lon + 180;
const Y = (lat: number) => 90 - lat;
const TICK = 250;
/** A practice flight covers the whole night in about a minute and a half. */
const SPEED = 1100;

export default function Tracker() {
  const [now, setNow] = useState(() => Date.now());
  // null = the real sky. Otherwise a practice flight at this moment of the night.
  const [practice, setPractice] = useState<{ t: number; playing: boolean } | null>(null);
  const [box, setBox] = useState({ w: 0, h: 0 });
  const { bottom } = useSafeAreaInsets();
  const year = new Date(now).getUTCFullYear();
  const { times, start, end } = useMemo(() => flight(year), [year]);

  useEffect(() => {
    const t = setInterval(() => {
      setNow(Date.now());
      setPractice((p) => (p?.playing ? (p.t + TICK * SPEED >= end ? null : { ...p, t: p.t + TICK * SPEED }) : p));
    }, practice?.playing ? TICK : 1000);
    return () => clearInterval(t);
  }, [practice?.playing, end]);

  const t = practice?.t ?? now;
  const sleigh = sleighAt(t);
  const flying = sleigh.phase === 'flying';
  const visited = flying ? sleigh.index : 0;
  const here = flying ? sleigh : NORTH_POLE;
  const home = nearestStop(new Date(now));
  const homeAt = times[STOPS.indexOf(home)];
  const jump = (by: number) => {
    const i = Math.min(STOPS.length - 1, Math.max(0, (flying ? sleigh.index : 0) - 1 + by));
    setPractice({ t: times[i] + 1000, playing: false });
  };

  return (
    <View style={{ flex: 1, backgroundColor: C.night }}>
      <Bars style="light" />
      <TopBar title={T.tracker.title} dark />
      <View style={{ flex: 1, overflow: 'hidden' /* see useRedrawnCanvas */ }} onLayout={(e) => setBox({ w: e.nativeEvent.layout.width, h: e.nativeEvent.layout.height })}
        accessible accessibilityLabel={flying ? T.tracker.mapTo(sleigh.next ? stopName(sleigh.next) : T.tracker.home) : T.tracker.mapHome}>
        {box.w > 0 && <Sky w={box.w} h={box.h} lat={here.lat} lon={here.lon} visited={visited} smooth={practice ? TICK : 900} />}
        {practice && <View style={s.badge}><Txt v="small" color={C.night}>{T.tracker.practice}</Txt></View>}
      </View>
      <View style={[s.panel, { paddingBottom: bottom + 20 }]}>
        <View style={{ gap: 2 }}>
          <Txt v="title" color={C.onNight}>{!flying ? T.tracker.atPole : sleigh.next ? T.tracker.next(stopName(sleigh.next)) : T.tracker.heading}</Txt>
          <Txt color={C.onNight2} style={{ fontVariant: ['tabular-nums'] }}>
            {!flying ? T.home.takeOff(duration(sleigh.leavesAt - t)) : `${sleigh.from ? T.tracker.left(stopName(sleigh.from)) : T.tracker.tookOff}\n${T.home.landing(duration(sleigh.nextAt - t))}`}
          </Txt>
        </View>
        <View style={s.facts}>
          <Fact label={T.tracker.visited} value={T.tracker.of(visited, STOPS.length)} />
          <Fact label={T.tracker.near(stopName(home))} value={`${dayOf(new Date(homeAt), 'short')}, ${clock(homeAt)}`} />
        </View>
        {practice ? (
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, direction: 'ltr' /* like any player */ }}>
            <IconButton name="player-skip-back" label={T.tracker.prev} color={C.onNight} bg={C.nightRaised} onPress={() => jump(-1)} />
            <IconButton name={practice.playing ? 'player-pause' : 'player-play'} label={practice.playing ? T.tracker.pause : T.tracker.play} color={C.onNight} bg={C.nightRaised} onPress={() => setPractice({ ...practice, playing: !practice.playing })} />
            <IconButton name="player-skip-forward" label={T.tracker.forward} color={C.onNight} bg={C.nightRaised} onPress={() => jump(1)} />
            <Button label={T.tracker.now} tone="night" style={{ flex: 1 }} onPress={() => setPractice(null)} />
          </View>
        ) : (
          <Button label={T.tracker.watch} icon="player-play" tone="night" onPress={() => setPractice({ t: start, playing: true })} />
        )}
      </View>
    </View>
  );
}

const Fact = ({ label, value }: { label: string; value: string }) => (
  <View style={{ flex: 1 }}><Txt v="small" color={C.onNight2}>{label}</Txt><Txt v="label" color={C.onNight} style={{ fontVariant: ['tabular-nums'] }}>{value}</Txt></View>
);

/** A flat world that slides under the sleigh. It is drawn three times side by side, so there is no edge at the date line. */
function Sky({ w, h, lat, lon, visited, smooth }: { w: number; h: number; lat: number; lon: number; visited: number; smooth: number }) {
  const land = useMemo(() => Skia.Path.MakeFromSVGString(LAND)!, []);
  const canvas = useRedrawnCanvas();
  const pin = useImage(require('../../assets/art/santa-pin.webp'));
  const scale = Math.max(w / 130, h / 150); // degrees across the screen
  const x = useSharedValue(X(lon)), y = useSharedValue(Y(lat));
  useEffect(() => {
    const ease = { duration: smooth, easing: Easing.linear };
    // Always slide the short way round, and let x run past 0..360. The drawing wraps it.
    const from = ((x.value % 360) + 360) % 360;
    const d = ((X(lon) - from + 540) % 360) - 180;
    x.value = from;
    x.value = withTiming(from + d, ease);
    y.value = withTiming(Y(lat), ease);
  }, [lat, lon, smooth, x, y]);
  // Stop a little above the pole, so the pin has room, and at the foot of Antarctica.
  const half = h / 2 / scale;
  const camera = useDerivedValue(() => [{ translateX: w / 2 }, { translateY: h / 2 }, { scale }, { translateX: -x.value }, { translateY: -Math.min(180 - half, Math.max(half - 32, y.value)) }]);
  const at = useDerivedValue(() => [{ translateX: x.value }, { translateY: y.value }]);
  const trail = useMemo(() => STOPS.slice(0, visited).map((st, i, all) => {
    // Start a new stroke instead of drawing a line back across the whole map at the date line.
    const pen = i && Math.abs(st.lon - all[i - 1].lon) < 180 ? 'L' : 'M';
    return `${pen}${X(st.lon)} ${Y(st.lat)}`;
  }).join('') || 'M0 0', [visited]);
  return (
    <Canvas opaque ref={canvas} style={{ flex: 1 }}>
      <Rect x={0} y={0} width={w} height={h} color={C.night} />
      <Group transform={camera}>
        {[-360, 0, 360].map((shift) => (
          <Group key={shift} transform={[{ translateX: shift }]}>
            <Path path={land} color="#24345C" />
            <Path path={trail} style="stroke" strokeWidth={0.5} color={C.lamp} opacity={0.7} />
            {STOPS.map((st, i) => <Circle key={st.name} cx={X(st.lon)} cy={Y(st.lat)} r={i < visited ? 0.9 : 0.6} color={i < visited ? C.lamp : '#6E80A8'} />)}
          </Group>
        ))}
        <Group transform={at}>{pin && <Image image={pin} x={-9} y={-20} width={18} height={20} fit="contain" />}</Group>
      </Group>
    </Canvas>
  );
}

const s = StyleSheet.create({
  badge: { position: 'absolute', top: 12, alignSelf: 'center', backgroundColor: C.lamp, borderRadius: 6, paddingHorizontal: 12, paddingVertical: 4 },
  panel: { backgroundColor: C.night, paddingHorizontal: GUTTER, paddingTop: 20, gap: 16, width: '100%', maxWidth: MAX_W, alignSelf: 'center' },
  facts: { flexDirection: 'row', gap: 16, backgroundColor: C.nightRaised, borderRadius: R.card, padding: 16 },
});
