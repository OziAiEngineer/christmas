import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { NativeStrip } from '../components/ads';
import { Postmark, Stamp } from '../components/stamp';
import { Button, goBack, Icon, IconButton, tick, Txt } from '../components/ui';
import { LANG, setLanguage, textOf } from '../lib/lang';
import { LANGS } from '../lib/langs';
import { getState } from '../lib/store';
import { C, GUTTER, MAX_W, R } from '../theme';

// The device's own language comes first, so most people only have to agree.
const OWN = { fontFamily: undefined, fontWeight: '600' } as const; // names the brand fonts have no letters for
const LIST = [LANG, ...LANGS.filter((l) => l !== LANG)];

/** The first screen on a new device, and reached from Settings later. It speaks whatever language is ticked. */
export default function Language() {
  const [pick, setPick] = useState(LANG);
  const [busy, setBusy] = useState(false);
  const { top } = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const settled = getState().welcomed;
  const t = textOf(pick.id);

  const go = async () => {
    setBusy(true);
    await setLanguage(pick.id).catch(() => {}); // not saved, for example on a full device: carry on in this language
    if (settled) goBack();
    else router.replace('/welcome');
  };
  const stampW = Math.min(width - GUTTER * 2, 400);
  return (
    <View style={{ flex: 1, backgroundColor: C.page, paddingTop: top + 8 }}>
      <View style={[s.column, s.head, settled && { paddingLeft: 8 }]}>
        {settled && <IconButton name="chevron-left" label={t.back} onPress={goBack} />}
        <Txt v="title" style={[{ flex: 1 }, pick.system && OWN]} accessibilityLiveRegion="polite">{t.language.title}</Txt>
        <Button label={t.language.go} disabled={busy} onPress={go} />
      </View>
      {height >= 700 && (
        <View style={{ alignItems: 'center', paddingVertical: 12 }} accessible={false} importantForAccessibility="no-hide-descendants">
          <View style={{ transform: [{ rotate: '-2deg' }] }}>
            <Stamp width={stampW} height={132} margin={9}>
              <View style={s.face}><Txt v="hand" maxFontSizeMultiplier={1} numberOfLines={1} adjustsFontSizeToFit color={C.onRed} style={{ width: '100%', textAlign: 'center', lineHeight: 52, fontSize: pick.system && !pick.rtl ? 29 : 38 /* shrinking to fit loses the last letter of Japanese */ }}>{pick.wish}</Txt></View>
            </Stamp>
            <View style={{ position: 'absolute', right: -14, top: 76 }}><Postmark size={64} date={new Date()} /></View>
          </View>
        </View>
      )}
      <ScrollView style={{ flex: 1 }} contentContainerStyle={[s.column, { paddingTop: 8, paddingBottom: 24 }]}>
        <View style={s.list}>
          {LIST.map((l, i) => {
            const on = l === pick;
            return (
              <Pressable key={l.id} accessibilityRole="radio" accessibilityState={{ checked: on }} accessibilityLabel={`${l.name}, ${l.english}`} onPress={() => { tick(); setPick(l); }}
                style={({ pressed }) => [s.row, i > 0 && s.line, pressed && { opacity: 0.6 }]}>
                <Txt v="label" style={l.system && OWN}>{l.name}</Txt>
                <Txt v="small" style={{ flex: 1 }}>{l.english === l.name ? '' : l.english}</Txt>
                {on && <Icon name="check" color={C.red} />}
              </Pressable>
            );
          })}
        </View>
        <Txt v="small" style={{ marginTop: 12 }}>{t.language.note}</Txt>
      </ScrollView>
      <NativeStrip more={!settled} />
    </View>
  );
}

const s = StyleSheet.create({
  column: { width: '100%', maxWidth: MAX_W, alignSelf: 'center', paddingHorizontal: GUTTER },
  head: { flexDirection: 'row', alignItems: 'center', gap: 12, minHeight: 64 },
  face: { flex: 1, backgroundColor: C.red, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 24, paddingBottom: 12 /* clear of the postmark */ },
  list: { backgroundColor: C.card, borderRadius: R.card, paddingHorizontal: 16 },
  row: { minHeight: 56, flexDirection: 'row', alignItems: 'center', gap: 12 },
  line: { borderTopWidth: 1, borderTopColor: C.line },
});
