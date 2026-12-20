import { Image } from 'expo-image';
import LottieView from 'lottie-react-native';
import { useEffect, type ReactNode } from 'react';
import { I18nManager, View, type StyleProp, type ViewStyle } from 'react-native';
import Animated, {
  Easing, Extrapolation, interpolate, useAnimatedProps, useAnimatedStyle, useReducedMotion, useSharedValue,
  withDelay, withRepeat, withSequence, withTiming, type EasingFunction, type EasingFunctionFactory, type SharedValue,
} from 'react-native-reanimated';
import Svg, { Circle, Path } from 'react-native-svg';
import { TEMPLATES } from '../data/art';
import { LAND } from '../data/land';
import { STOPS, type Stop } from '../lib/sleigh';
import { C } from '../theme';
import { Postmark, Stamp } from './stamp';
import { Icon } from './ui';

// The pictures on the three welcome pages. Each one arrives like post: the stamp lands, the postmark comes down, then the picture moves.

/** The room a picture has, worked out by the welcome screen. */
export type Size = { w: number; h: number };

const art = (id: string) => TEMPLATES.find((t) => t.id === id)!.src;
// Made once here: a new easing on every render would start the animation again.
const SETTLE = Easing.bezier(0.22, 1, 0.36, 1); // the same as the postmark on a finished card
const POP = Easing.out(Easing.back(2.2));
const FLY = Easing.inOut(Easing.quad);
const margin = (w: number) => Math.round(w / 22) + 4; // the white edge of a stamp this wide

/** 0 to 1 once, `delay` ms after the page opens. With reduced motion it is 1 from the start, so the still picture is the finished one. */
function useOnce(duration: number, delay = 0, easing: EasingFunction | EasingFunctionFactory = SETTLE) {
  const still = useReducedMotion();
  const t = useSharedValue(still ? 1 : 0);
  useEffect(() => {
    if (!still) t.value = withDelay(delay, withTiming(1, { duration, easing }));
  }, [still, t, delay, duration, easing]);
  return t;
}

/** 0 to 1 and back, gently, for as long as the page is open, starting after `delay`. Still, with reduced motion. */
function useSway(period: number, delay: number) {
  const still = useReducedMotion();
  const t = useSharedValue(0);
  useEffect(() => {
    if (still) return;
    const half = { duration: period / 2, easing: Easing.inOut(Easing.sin) };
    t.value = withDelay(delay, withRepeat(withSequence(withTiming(1, half), withTiming(0, half)), -1));
  }, [still, t, period, delay]);
  return t;
}

type Arrival = { tilt: number; delay?: number; from?: -1 | 0 | 1; float?: SharedValue<number>; style?: StyleProp<ViewStyle>; children: ReactNode };
/** Lands at its tilt: dropped from above, or slid in from one side (`from`, mirrored for right-to-left). */
function Land({ tilt, delay = 0, from = 0, float, style, children }: Arrival) {
  const t = useOnce(560, delay);
  const side = (I18nManager.isRTL ? -1 : 1) * from;
  const moving = useAnimatedStyle(() => {
    const left = 1 - t.value;
    return {
      opacity: interpolate(t.value, [0, 0.35], [0, 1], Extrapolation.CLAMP),
      transform: [
        { translateX: side * 90 * left },
        { translateY: (from ? 0 : 28) * left - (float ? float.value * 4 : 0) },
        { rotate: `${tilt + (from ? side * 14 : Math.sign(tilt) * 8) * left}deg` },
      ],
    };
  });
  return <Animated.View style={[style, moving]}>{children}</Animated.View>;
}

/**
 * A stamp with its postmark, which comes down with a thud once the stamp has landed. `over` lies on top, past the stamp's edge.
 * `ltr` keeps the postmark top right in every language, for a picture that is never mirrored.
 */
function Posted({ w, h, ink, over, ltr, children, ...arrival }: Size & Omit<Arrival, 'children'> & { ink?: string; over?: ReactNode; ltr?: boolean; children: ReactNode }) {
  const thud = useOnce(260, (arrival.delay ?? 0) + 460);
  const mark = useAnimatedStyle(() => ({ opacity: thud.value, transform: [{ scale: 1.5 - 0.5 * thud.value }] }));
  return (
    <Land {...arrival}>
      <Stamp width={w} height={h} margin={margin(w)}>{children}</Stamp>
      {over}
      <View pointerEvents="none" style={[{ position: 'absolute', left: 0, top: 0, right: 0, bottom: 0 }, ltr && { direction: 'ltr' }]}>
        <Animated.View style={[{ position: 'absolute', right: -w * 0.16, top: -w * 0.02 }, mark]}>
          <Postmark size={w * 0.34} date={new Date()} color={ink} opacity={0.85} />
        </Animated.View>
      </View>
    </Land>
  );
}

/** A sticker pressed on with a little overshoot. */
function Sticker({ src, delay, turn, style }: { src: number; delay: number; turn: number; style: ViewStyle }) {
  const t = useOnce(420, delay, POP);
  const pop = useAnimatedStyle(() => ({
    opacity: interpolate(t.value, [0, 0.15], [0, 1], Extrapolation.CLAMP),
    transform: [{ scale: t.value }, { rotate: `${turn - 30 * (1 - t.value)}deg` }],
  }));
  return <Animated.View style={[{ position: 'absolute' }, style, pop]}><Image source={src} style={{ flex: 1 }} contentFit="contain" /></Animated.View>;
}

// ---- 1. A call from Santa

/** A green phone that rings: it shakes, rests, and sends out rings. */
function Ringing({ size, delay }: { size: number; delay: number }) {
  const still = useReducedMotion();
  const shown = useOnce(420, delay, POP);
  const shake = useSharedValue(0), wave = useSharedValue(0);
  useEffect(() => {
    if (still) return;
    const buzz = withSequence(...[1, -1, 1, -1, 1, 0].map((v) => withTiming(v, { duration: 60 })), withTiming(0, { duration: 1040 }));
    shake.value = withDelay(delay + 420, withRepeat(buzz, -1));
    wave.value = withDelay(delay + 420, withRepeat(withTiming(1, { duration: 1400, easing: Easing.out(Easing.quad) }), -1));
  }, [still, shake, wave, delay]);
  const badge = useAnimatedStyle(() => ({ opacity: interpolate(shown.value, [0, 0.15], [0, 1], Extrapolation.CLAMP), transform: [{ scale: shown.value }] }));
  const icon = useAnimatedStyle(() => ({ transform: [{ rotate: `${shake.value * 16}deg` }] }));
  const ring1 = useAnimatedStyle(() => ({ opacity: 0.55 * (1 - wave.value), transform: [{ scale: 1 + 0.9 * wave.value }] }));
  const ring2 = useAnimatedStyle(() => {
    const p = (wave.value + 0.5) % 1;
    return { opacity: wave.value > 0 ? 0.55 * (1 - p) : 0, transform: [{ scale: 1 + 0.9 * p }] };
  });
  const round = { position: 'absolute', width: size, height: size, borderRadius: size / 2 } as const;
  return (
    <Animated.View style={[{ width: size, height: size }, badge]}>
      {!still && <Animated.View style={[round, { borderWidth: 3, borderColor: C.good }, ring1]} />}
      {!still && <Animated.View style={[round, { borderWidth: 3, borderColor: C.good }, ring2]} />}
      <View style={[round, { backgroundColor: C.good, borderWidth: 3, borderColor: C.card, alignItems: 'center', justifyContent: 'center' }]}>
        <Animated.View style={icon}><Icon name="phone" size={size * 0.46} color="#FFFFFF" /></Animated.View>
      </View>
    </Animated.View>
  );
}

/** Santa skating on the snow, as he looks in a video call, with the phone ringing on the corner of the stamp. */
export function Call({ w, h }: Size) {
  const still = useReducedMotion();
  const m = margin(w), iw = w - m * 2, ih = h - m * 2;
  // He is small inside a large empty frame, as in the call: the frame runs past the stamp and his skates sit low on the snow.
  const s = iw * 1.4;
  const badge = Math.round(w * 0.22);
  return (
    <Posted w={w} h={h} tilt={-3} over={<View style={{ position: 'absolute', left: -badge * 0.3, bottom: h * 0.12 }}><Ringing size={badge} delay={900} /></View>}>
      <View style={{ flex: 1, backgroundColor: '#AED7D5' }}>
        <Image source={require('../../assets/art/letter/03.webp')} style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '42%' }} contentFit="cover" contentPosition="bottom" />
        <LottieView source={require('../../assets/media/santa.json')} autoPlay={!still} loop style={{ position: 'absolute', width: s, height: s, left: (iw - s) / 2, top: ih * 0.92 - s * 0.83 }} />
      </View>
    </Posted>
  );
}

// ---- 2. Photo cards

/** Two cards dealt onto the table, then stickers pressed on: a hat for the face, a star for the other. */
export function Cards({ w, h }: Size) {
  const cw = w * 0.72, ch = h * 0.72;
  const float = useSway(3200, 1600);
  // Where the gingerbread's face is, on a 600 × 800 picture drawn to cover the stamp.
  const m = margin(cw), iw = cw - m * 2, ih = ch - m * 2;
  const k = Math.max(iw / 600, ih / 800), ox = m + (iw - 600 * k) / 2, oy = m + (ih - 800 * k) / 2;
  const [fx, fy, fw, fh] = TEMPLATES.find((t) => t.id === 'face-02')!.box;
  const hatW = fw * 600 * k * 1.7, hatH = hatW * (398 / 577);
  const hat = { left: ox + (fx + fw / 2) * 600 * k - hatW / 2, top: oy + (fy + fh * 0.32) * 800 * k - hatH, width: hatW, height: hatH };
  const star = cw * 0.3;
  return (
    <View style={{ width: w * 1.16, height: h }}>
      <Land tilt={-7} from={-1} style={{ position: 'absolute', left: 0, bottom: 0 }}>
        <Stamp width={cw} height={ch} margin={10}><Image source={art('frame-14')} style={{ flex: 1, backgroundColor: '#C9D6E3' }} contentFit="cover" /></Stamp>
        <Sticker src={require('../../assets/art/fun/33.webp')} delay={1250} turn={-14} style={{ left: -star * 0.28, bottom: ch * 0.06, width: star, height: star * (487 / 512) }} />
      </Land>
      <Posted w={cw} h={ch} tilt={5} from={1} delay={160} float={float} style={{ position: 'absolute', right: 0, top: 0 }}
        over={
          // The picture is not mirrored for right-to-left languages, so neither is the hat on it.
          <View pointerEvents="none" style={{ position: 'absolute', left: 0, top: 0, right: 0, bottom: 0, direction: 'ltr' }}>
            <Sticker src={require('../../assets/art/dress/05.webp')} delay={1000} turn={-8} style={hat} />
          </View>
        }>
        <Image source={art('face-02')} style={{ flex: 1, backgroundColor: '#C9D6E3' }} contentFit="cover" />
      </Posted>
    </View>
  );
}

// ---- 3. The sleigh

const xy = (p: Stop) => [p.lon + 180, 90 - p.lat] as const;
const line = (stops: Stop[]) => 'M' + stops.map((p) => xy(p).join(' ')).join('L');
// The flight starts at Lahore, far enough past the edge of the map that the pin is out of sight until it moves.
const AHEAD = STOPS.slice(10, 17); // Singapore to Lahore: flown already
const FLOWN = STOPS.slice(16, 32); // Lahore to London, drawn while you watch
const TRIP = [...FLOWN, STOPS[32]].map(xy); // and on to Dublin, where the pin stays
const MILES = TRIP.reduce<number[]>((sum, p, i) => [...sum, i ? sum[i - 1] + Math.hypot(p[0] - TRIP[i - 1][0], p[1] - TRIP[i - 1][1]) : 0], []);
const ROUTE = MILES[FLOWN.length - 1], ALL = MILES[MILES.length - 1];
const VIEW = { x: 150, y: 8, w: 90, h: 120 }; // the Atlantic to India

/** Where the sleigh is after `d` of the trip, in map units. */
function along(d: number) {
  'worklet';
  let i = 1;
  while (i < MILES.length - 1 && MILES[i] < d) i++;
  const a = TRIP[i - 1], b = TRIP[i];
  const f = Math.min(1, Math.max(0, (d - MILES[i - 1]) / (MILES[i] - MILES[i - 1] || 1)));
  return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f];
}

const AnimatedPath = Animated.createAnimatedComponent(Path);
const AnimatedCircle = Animated.createAnimatedComponent(Circle);

/** A stop lights up as the sleigh passes it. */
function Lit({ at, trip, p }: { at: number; trip: SharedValue<number>; p: Stop }) {
  const props = useAnimatedProps(() => ({ r: interpolate(trip.value * ALL, [at, at + 3, at + 5], [0, 1.6, 1.1], Extrapolation.CLAMP) }));
  const [cx, cy] = xy(p);
  return <AnimatedCircle cx={cx} cy={cy} fill={C.lamp} animatedProps={props} />;
}

/** Part of the real map, with the route drawing itself behind the sleigh until it waits over Dublin. */
export function Sleigh({ w, h }: Size) {
  const m = margin(w), iw = w - m * 2, ih = h - m * 2;
  const k = Math.max(iw / VIEW.w, ih / VIEW.h), ox = (iw - VIEW.w * k) / 2, oy = (ih - VIEW.h * k) / 2; // as "slice" draws it
  const pinH = ih * 0.21, pinW = pinH * (155 / 195);
  const trip = useOnce(3400, 500, FLY);
  const hover = useSway(1800, 3900); // waiting over Dublin
  const route = useAnimatedProps(() => ({ strokeDashoffset: ROUTE - Math.min(ROUTE, trip.value * ALL) }));
  const pin = useAnimatedStyle(() => {
    const [x, y] = along(trip.value * ALL);
    return { transform: [{ translateX: ox + (x - VIEW.x) * k - pinW / 2 }, { translateY: oy + (y - VIEW.y) * k - pinH - hover.value * 4 }] };
  });
  const box = `${VIEW.x} ${VIEW.y} ${VIEW.w} ${VIEW.h}`;
  return (
    <Posted w={w} h={h} tilt={3} ink="#8593AD" ltr>
      <View style={{ flex: 1, backgroundColor: C.night, direction: 'ltr' }}>
        <Svg width="100%" height="100%" viewBox={box} preserveAspectRatio="xMidYMid slice">
          <Path d={LAND} fill="#24345C" />
          <Path d={line(AHEAD)} stroke={C.lamp} strokeWidth={0.6} opacity={0.8} fill="none" />
          {STOPS.map((p) => <Circle key={p.name} cx={xy(p)[0]} cy={xy(p)[1]} r={1.1} fill={AHEAD.includes(p) ? C.lamp : '#6E80A8'} />)}
        </Svg>
        {/* Only the route and the lights move, so the large map is drawn once. */}
        <Svg width="100%" height="100%" viewBox={box} preserveAspectRatio="xMidYMid slice" style={{ position: 'absolute' }}>
          <AnimatedPath d={line(FLOWN)} stroke={C.lamp} strokeWidth={0.6} opacity={0.8} fill="none" strokeDasharray={[ROUTE, ROUTE]} animatedProps={route} />
          {FLOWN.map((p, i) => <Lit key={p.name} p={p} at={MILES[i]} trip={trip} />)}
        </Svg>
        <Animated.View style={[{ position: 'absolute', left: 0, top: 0, width: pinW, height: pinH }, pin]}>
          <Image source={require('../../assets/art/santa-pin.webp')} style={{ flex: 1 }} contentFit="contain" contentPosition="bottom" />
        </Animated.View>
      </View>
    </Posted>
  );
}
