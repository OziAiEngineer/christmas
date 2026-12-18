import { type ReactNode } from 'react';
import { View, type StyleProp, type ViewStyle } from 'react-native';
import Svg, { Circle, Defs, G, Path, Text as SvgText, TextPath } from 'react-native-svg';
import { C } from '../theme';

/** The outline of a postage stamp: a rectangle with half-round bites along every edge. */
export function perforated(w: number, h: number, pitch = 10, r = 3) {
  const edge = (len: number) => Math.max(3, Math.round(len / pitch));
  const nx = edge(w), ny = edge(h);
  const px = w / nx, py = h / ny;
  const bites = (n: number, p: number, at: (d: number) => string) =>
    Array.from({ length: n - 1 }, (_, i) => `L${at((i + 1) * p - r)}A${r} ${r} 0 0 0 ${at((i + 1) * p + r)}`).join('');
  return 'M0 0' + bites(nx, px, (d) => `${d} 0`) + `L${w} 0` + bites(ny, py, (d) => `${w} ${d}`) + `L${w} ${h}` +
    bites(nx, px, (d) => `${w - d} ${h}`) + `L0 ${h}` + bites(ny, py, (d) => `0 ${h - d}`) + 'Z';
}

/** Anything, printed on a stamp. */
export function Stamp({ width, height, margin = 8, children, style }: { width: number; height: number; margin?: number; children: ReactNode; style?: StyleProp<ViewStyle> }) {
  const d = perforated(width, height);
  return (
    <View style={[{ width, height: height + 2 }, style]}>
      <Svg width={width} height={height + 2} style={{ position: 'absolute' }}>
        <Path d={d} fill={C.ink} opacity={0.14} y={2} />
        <Path d={d} fill={C.card} />
      </Svg>
      <View style={{ position: 'absolute', left: margin, top: margin, width: width - margin * 2, height: height - margin * 2, overflow: 'hidden' }}>{children}</View>
    </View>
  );
}

const LETTERS = 'Figtree_600SemiBold';
/** The cancellation mark that goes over a stamp. */
export function Postmark({ size = 88, date, color = C.ink, opacity = 0.75 }: { size?: number; date: Date; color?: string; opacity?: number }) {
  const day = String(date.getDate());
  // Part of the picture, like the words round the edge, so it stays the same in every language.
  const month = date.toLocaleDateString('en-GB', { month: 'short' });
  const wave = (y: number) => `M98 ${y}q8 -6 16 0t16 0t16 0t16 0`;
  return (
    <Svg width={size * 1.65} height={size} viewBox="0 0 165 100" accessible={false}>
      <G opacity={opacity} stroke={color} strokeWidth={2} fill="none">
        <Circle cx={50} cy={50} r={47} />
        <Circle cx={50} cy={50} r={29} strokeWidth={1.2} />
        {[34, 45, 56, 67].map((y) => <Path key={y} d={wave(y)} />)}
      </G>
      <Defs>
        <Path id="over" d="M15.5 50a34.5 34.5 0 0 1 69 0" />
        <Path id="under" d="M10.5 50a39.5 39.5 0 0 0 79 0" />
      </Defs>
      <G fill={color} opacity={opacity}>
        <SvgText fontFamily={LETTERS} fontSize={10.5} letterSpacing={1.2} textAnchor="middle"><TextPath href="#over" startOffset="50%">NORTH POLE</TextPath></SvgText>
        <SvgText fontFamily={LETTERS} fontSize={9} letterSpacing={1} textAnchor="middle"><TextPath href="#under" startOffset="50%">SANTA MAIL</TextPath></SvgText>
        <SvgText fontFamily="BricolageGrotesque_600SemiBold" fontSize={22} x={50} y={54} textAnchor="middle">{day}</SvgText>
        <SvgText fontFamily={LETTERS} fontSize={10} x={50} y={66} textAnchor="middle">{month}</SvgText>
      </G>
    </Svg>
  );
}
