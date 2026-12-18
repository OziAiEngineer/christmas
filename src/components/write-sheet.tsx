import { setStatusBarStyle } from 'expo-status-bar';
import { useContext, useState } from 'react';
import { KeyboardAvoidingView, Modal, Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { T } from '../lib/lang';
import { C, GUTTER, MAX_W, R } from '../theme';
import { ART_FONTS, INKS, type Writing } from './artwork';
import { Button, IconButton, ScreenEdges, Txt, tick } from './ui';

/** Full-screen writing: text, lettering, ink, and a few ready-made lines. */
export function WriteSheet({ title, initial, ideas, max, multiline = true, onDone, onClose }: {
  title: string; initial: Writing; ideas: { label: string; text: string }[]; max: number; multiline?: boolean; onDone: (w: Writing) => void; onClose: () => void;
}) {
  const [w, setW] = useState(initial);
  const { top, bottom } = useContext(ScreenEdges);
  const pale = w.color === '#FFFFFF';
  return (
    <Modal animationType="slide" onShow={() => setStatusBarStyle('dark')} onRequestClose={onClose} statusBarTranslucent navigationBarTranslucent>
      <KeyboardAvoidingView behavior="padding" style={{ flex: 1, backgroundColor: C.page, paddingTop: top + 4 }}>
        <View style={s.bar}>
          <IconButton name="x" label={T.sheet.close} onPress={onClose} />
          <Txt v="heading" style={{ flex: 1 }}>{title}</Txt>
          <Button label={T.sheet.done} onPress={() => onDone({ ...w, text: w.text.trimEnd() })} style={{ marginRight: 12 }} />
        </View>
        <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={[s.column, { paddingBottom: bottom + 24 }]}>
          <TextInput value={w.text} onChangeText={(text) => setW({ ...w, text })} multiline={multiline} autoFocus={!initial.text} maxLength={max}
            accessibilityLabel={title} placeholder={T.sheet.write} placeholderTextColor={C.muted} textAlignVertical="top" selectionColor={C.red}
            style={[s.input, { fontFamily: w.font, color: w.color, backgroundColor: pale ? C.ink2 : C.card }]} />
          <Txt v="label" style={s.label}>{T.sheet.lettering}</Txt>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} style={s.bleed} contentContainerStyle={{ gap: 8, paddingHorizontal: GUTTER }} keyboardShouldPersistTaps="handled">
            {ART_FONTS.map((f) => (
              <Pressable key={f.id} accessibilityRole="radio" accessibilityState={{ checked: w.font === f.id }} onPress={() => { tick(); setW({ ...w, font: f.id }); }}
                style={[s.font, { backgroundColor: w.font === f.id ? C.ink : C.raised }]}>
                <Txt maxFontSizeMultiplier={1.2} style={{ fontFamily: f.id, fontSize: 20, lineHeight: 28 }} color={w.font === f.id ? C.card : C.ink}>{f.label}</Txt>
              </Pressable>
            ))}
          </ScrollView>
          <Txt v="label" style={s.label}>{T.sheet.ink}</Txt>
          <View style={{ flexDirection: 'row', marginLeft: -6 }}>
            {INKS.map((c) => (
              <Pressable key={c.id} accessibilityRole="radio" accessibilityLabel={c.label} accessibilityState={{ checked: w.color === c.id }} onPress={() => { tick(); setW({ ...w, color: c.id }); }}
                style={s.inkHit}>
                <View style={[s.ink, { backgroundColor: c.id }]} />
                {w.color === c.id && <View style={s.inkOn} />}
              </Pressable>
            ))}
          </View>
          {ideas.length > 0 && (
            <>
              <Txt v="label" style={s.label}>{T.sheet.from}</Txt>
              {ideas.map((i) => (
                <Pressable key={i.label} accessibilityRole="button" onPress={() => { tick(); setW({ ...w, text: i.text }); }} style={({ pressed }) => [s.idea, pressed && { opacity: 0.6 }]}>
                  <Txt color={C.ink}>{i.label}</Txt>
                </Pressable>
              ))}
            </>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </Modal>
  );
}

const s = StyleSheet.create({
  bar: { flexDirection: 'row', alignItems: 'center', gap: 4, paddingHorizontal: 8 },
  column: { padding: GUTTER, paddingTop: 12, width: '100%', maxWidth: MAX_W, alignSelf: 'center' },
  input: { minHeight: 200, borderRadius: R.card, padding: 16, fontSize: 24, lineHeight: 32, borderWidth: 1, borderColor: C.line },
  label: { marginTop: 24, marginBottom: 12 },
  bleed: { marginHorizontal: -GUTTER, flexGrow: 0 },
  font: { minHeight: 48, paddingHorizontal: 16, borderRadius: R.control, justifyContent: 'center' },
  inkHit: { flex: 1, maxWidth: 52, height: 48, alignItems: 'center', justifyContent: 'center' },
  ink: { width: 32, height: 32, borderRadius: 16, borderWidth: 1, borderColor: 'rgba(20,33,61,0.25)' },
  inkOn: { position: 'absolute', width: 42, height: 42, borderRadius: 21, borderWidth: 2, borderColor: C.ink },
  idea: { minHeight: 48, justifyContent: 'center', paddingVertical: 12, borderBottomWidth: 1, borderBottomColor: C.line },
});
