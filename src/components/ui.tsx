import * as Haptics from 'expo-haptics';
import { NavigationBar } from 'expo-navigation-bar';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { createContext, useCallback, useEffect, useRef, type ComponentRef, type ReactNode } from 'react';
import { I18nManager, Platform, Pressable, ScrollView, StyleSheet, Text, View, type StyleProp, type TextProps, type TextStyle, type ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SvgXml } from 'react-native-svg';
import { LANG, T } from '../lib/lang';
import { C, F, GUTTER, MAX_W, R } from '../theme';
import { ICONS } from './icons';

export type IconName = keyof typeof ICONS;
const POINTS = /^(chevron|send)/; // these turn round with the layout. Play and skip do not, as on any player

export function Icon({ name, size = 22, color = C.ink2 }: { name: IconName; size?: number; color?: string }) {
  return <SvgXml xml={`<svg viewBox="0 0 24 24">${ICONS[name]}</svg>`} width={size} height={size} color={color} style={I18nManager.isRTL && POINTS.test(name) ? { transform: [{ scaleX: -1 }] } : undefined} />;
}

const type = StyleSheet.create({
  hero: { ...F.display, fontSize: 34, lineHeight: 38, color: C.ink, letterSpacing: LANG.system ? 0 : -0.3 /* it would pull Arabic letters apart */ },
  title: { ...F.display, fontSize: 24, lineHeight: 28, color: C.ink },
  heading: { ...F.display, fontSize: 18, lineHeight: 22, color: C.ink },
  body: { ...F.body, fontSize: 16, lineHeight: 24, color: C.ink2 },
  label: { ...F.strong, fontSize: 16, lineHeight: 22, color: C.ink },
  small: { ...F.body, fontSize: 14, lineHeight: 20, color: C.muted },
  hand: { ...F.hand, fontSize: 26, lineHeight: 30, color: C.ink, paddingRight: 6 }, // the last letter leans past its box
});
export function Txt({ v = 'body', color, style, ...rest }: TextProps & { v?: keyof typeof type; color?: string }) {
  const heading = v === 'hero' || v === 'title' || v === 'heading';
  const look = StyleSheet.flatten([type[v], color ? { color } : null, style]) as TextStyle;
  const tall = LANG.tall && look.lineHeight ? { lineHeight: Math.round(look.lineHeight * LANG.tall) } : null;
  return <Text accessibilityRole={heading ? 'header' : undefined} maxFontSizeMultiplier={1.6} {...rest} style={[look, tall]} />;
}

const BTN = {
  red: { bg: C.red, down: C.redDown, fg: C.onRed },
  quiet: { bg: C.raised, down: '#D9E1EA', fg: C.ink },
  night: { bg: C.nightRaised, down: '#24345C', fg: C.onNight },
  paper: { bg: C.card, down: C.raised, fg: C.ink },
} as const;
export function Button({ label, icon, onPress, tone = 'red', disabled, style }: {
  label: string; icon?: IconName; onPress: () => void; tone?: keyof typeof BTN; disabled?: boolean; style?: StyleProp<ViewStyle>;
}) {
  const t = BTN[tone];
  return (
    <Pressable accessibilityRole="button" accessibilityState={{ disabled }} disabled={disabled} onPress={onPress}
      style={({ pressed }) => [s.btn, { backgroundColor: pressed ? t.down : t.bg }, disabled && { opacity: 0.45 }, style]}>
      {icon && <Icon name={icon} size={20} color={t.fg} />}
      <Txt v="label" maxFontSizeMultiplier={1.4} color={t.fg} style={{ flexShrink: 1 }}>{label}</Txt>
    </Pressable>
  );
}

export function IconButton({ name, label, onPress, color = C.ink, bg, disabled }: {
  name: IconName; label: string; onPress: () => void; color?: string; bg?: string; disabled?: boolean;
}) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} accessibilityState={{ disabled }} disabled={disabled} onPress={onPress}
      style={({ pressed }) => [s.iconBtn, { backgroundColor: pressed ? 'rgba(95,108,132,0.22)' : bg ?? 'transparent' }, disabled && { opacity: 0.35 }]}>
      <Icon name={name} color={color} />
    </Pressable>
  );
}

/** A single choice from a short row. */
export function Chips<T extends string>({ options, value, onChange, dark }: {
  options: readonly { id: T; label: string }[]; value: T | null; onChange: (id: T) => void; dark?: boolean;
}) {
  const row = useRef<ComponentRef<typeof ScrollView>>(null);
  const x = useRef<Partial<Record<T, number>>>({});
  // Only once the place is known: in Arabic and Urdu the first one is at the far right, not at 0.
  const reveal = useCallback(() => { const at = value && x.current[value]; if (typeof at === 'number') row.current?.scrollTo({ x: Math.max(0, at - 120) }); }, [value]);
  useEffect(reveal, [reveal]);
  return (
    <ScrollView ref={row} onContentSizeChange={reveal} horizontal showsHorizontalScrollIndicator={false} style={{ flexGrow: 0, flexShrink: 0 }} contentContainerStyle={{ gap: 8, paddingHorizontal: GUTTER }} keyboardShouldPersistTaps="handled">
      {options.map((o) => {
        const on = o.id === value;
        const bg = on ? (dark ? C.onNight : C.ink) : dark ? C.nightRaised : C.raised;
        return (
          <Pressable key={o.id} accessibilityRole="radio" accessibilityState={{ checked: on }} onPress={() => { tick(); onChange(o.id); }}
            onLayout={(e) => { x.current[o.id] = e.nativeEvent.layout.x; if (on) reveal(); }} style={{ paddingVertical: 4 }}>
            <View style={[s.chip, { backgroundColor: bg }]}><Text maxFontSizeMultiplier={1.4} style={{ ...F.medium, fontSize: 15, color: on ? (dark ? C.night : C.card) : dark ? C.onNight : C.ink }}>{o.label}</Text></View>
          </Pressable>
        );
      })}
    </ScrollView>
  );
}

/** The real edges of the screen. For full-screen sheets, which also cover the banner; everything else uses useSafeAreaInsets. */
export const ScreenEdges = createContext({ top: 0, bottom: 0 });

/** Sets the colour of the clock and of Android's own buttons: `dark` on light screens, `light` on night ones. */
export const Bars = ({ style }: { style: 'light' | 'dark' }) => <><StatusBar style={style} /><NavigationBar style={style} /></>;

export const tick = () => { if (Platform.OS !== 'web') Haptics.selectionAsync().catch(() => {}); };
export const thud = () => { if (Platform.OS !== 'web') Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium).catch(() => {}); };

export const goBack = () => (router.canGoBack() ? router.back() : router.replace('/'));

export function TopBar({ title, right, dark, onBack = goBack }: { title: string; right?: ReactNode; dark?: boolean; onBack?: () => void }) {
  const { top } = useSafeAreaInsets();
  return (
    <View style={[s.topBar, { paddingTop: top + 4 }]}>
      <IconButton name="chevron-left" label={T.back} onPress={onBack} color={dark ? C.onNight : C.ink} />
      <Txt v="heading" color={dark ? C.onNight : C.ink} style={{ flex: 1 }} numberOfLines={1}>{title}</Txt>
      {right}
    </View>
  );
}

/** A pushed screen: title bar, then scrolling content in one readable column. */
export function Page({ title, right, children, dark, footer }: { title: string; right?: ReactNode; children: ReactNode; dark?: boolean; footer?: ReactNode }) {
  const { bottom } = useSafeAreaInsets();
  return (
    <View style={{ flex: 1, backgroundColor: dark ? C.night : C.page }}>
      <TopBar title={title} right={right} dark={dark} />
      <ScrollView style={{ flex: 1 }} keyboardShouldPersistTaps="handled" contentContainerStyle={[s.column, { paddingTop: 12, paddingBottom: footer ? 24 : bottom + 32 }]}>{children}</ScrollView>
      {footer && <View style={[s.footer, { paddingBottom: bottom + 12, borderTopColor: dark ? C.nightLine : C.line }]}>{footer}</View>}
    </View>
  );
}

/** A tab's own screen: large title, no back button. */
export function TabPage({ title, children }: { title: string; children: ReactNode }) {
  const { top } = useSafeAreaInsets();
  return (
    <ScrollView style={{ flex: 1, backgroundColor: C.page }} contentContainerStyle={[s.column, { paddingTop: top + 20, paddingBottom: 32 }]}>
      <Txt v="hero" style={{ marginBottom: 20 }}>{title}</Txt>
      {children}
    </ScrollView>
  );
}

export function Row({ art, title, note, onPress, last }: { art: ReactNode; title: string; note: string; onPress: () => void; last?: boolean }) {
  return (
    <Pressable accessibilityRole="button" onPress={onPress} style={({ pressed }) => [s.row, !last && s.rowLine, pressed && { opacity: 0.6 }]}>
      <View style={s.rowArt}>{art}</View>
      <View style={{ flex: 1, gap: 2 }}>
        <Txt v="heading" accessibilityRole="text">{title}</Txt>
        <Txt v="small">{note}</Txt>
      </View>
      <Icon name="chevron-right" color={C.muted} />
    </Pressable>
  );
}

const s = StyleSheet.create({
  btn: { minHeight: 48, borderRadius: R.control, paddingHorizontal: 16, paddingVertical: 12, flexDirection: 'row', gap: 8, alignItems: 'center', justifyContent: 'center' },
  iconBtn: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center' },
  chip: { minHeight: 40, paddingHorizontal: 16, paddingVertical: 8, borderRadius: R.control, justifyContent: 'center' },
  topBar: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 8, paddingBottom: 4 },
  column: { paddingHorizontal: GUTTER, width: '100%', maxWidth: MAX_W, alignSelf: 'center' },
  footer: { paddingHorizontal: GUTTER, paddingTop: 12, borderTopWidth: StyleSheet.hairlineWidth, width: '100%', maxWidth: MAX_W, alignSelf: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 16, paddingVertical: 12, minHeight: 88 },
  rowLine: { borderBottomWidth: 1, borderBottomColor: C.line },
  rowArt: { width: 64, height: 64, alignItems: 'center', justifyContent: 'center' },
});
