import { useState } from 'react';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { Postmark } from '../components/stamp';
import { Button, Icon, Page, thud, tick, Txt } from '../components/ui';
import { pickOfDay } from '../lib/christmas';
import { T } from '../lib/lang';
import { setState, useStore } from '../lib/store';
import { C, F, R } from '../theme';

export default function NiceList() {
  const { name } = useStore();
  const [done, setDone] = useState<number[]>([]);
  const [open, setOpen] = useState(false);
  const who = name.trim();
  const nice = done.length >= 2;
  const toggle = (i: number) => { tick(); setOpen(false); setDone((d) => (d.includes(i) ? d.filter((x) => x !== i) : [...d, i])); };

  return (
    <Page title={T.niceList.title} footer={<Button label={T.niceList.look} icon="list-search" disabled={!who} onPress={() => { setOpen(true); thud(); }} />}>
      {open && (
        <View style={s.page} accessibilityLiveRegion="polite">
          <View style={{ position: 'absolute', right: -28, top: 8, transform: [{ rotate: '10deg' }] }}><Postmark size={76} date={new Date()} color={nice ? C.good : C.ink2} /></View>
          <Txt v="small">{nice ? T.niceList.nice : T.niceList.nearly}</Txt>
          <Txt v="hand" style={{ fontSize: 40, lineHeight: 48, paddingRight: 90, textDecorationLine: nice ? 'underline' : 'none' }}>{who}</Txt>
          <Txt color={C.ink}>{nice ? T.niceList.result(done.length) : T.niceList.oneMore}</Txt>
          {!nice && <Txt color={C.ink}>{pickOfDay(T.niceList.ideas, new Date())}</Txt>}
        </View>
      )}
      <Txt v="label" style={{ marginBottom: 8 }}>{T.niceList.who}</Txt>
      <TextInput value={name} onChangeText={(v) => { setOpen(false); setState({ name: v }); }} accessibilityLabel={T.niceList.name} placeholder={T.niceList.firstName} placeholderTextColor={C.muted} maxLength={30} autoCapitalize="words" returnKeyType="done" style={s.input} />
      <Txt v="label" style={{ marginTop: 28, marginBottom: 12 }}>{T.niceList.what}</Txt>
      <View style={s.list}>
        {T.niceList.deeds.map((d, i) => {
          const on = done.includes(i);
          return (
            <Pressable key={d} accessibilityRole="checkbox" accessibilityState={{ checked: on }} onPress={() => toggle(i)} style={[s.deed, i > 0 && s.line]}>
              <View style={[s.box, on && { backgroundColor: C.red, borderColor: C.red }]}>{on && <Icon name="check" size={18} color={C.onRed} />}</View>
              <Txt color={C.ink} style={{ flex: 1 }}>{d}</Txt>
            </Pressable>
          );
        })}
      </View>
    </Page>
  );
}

const s = StyleSheet.create({
  page: { backgroundColor: C.card, borderRadius: R.card, padding: 20, marginBottom: 24, gap: 4, overflow: 'hidden' },
  input: { minHeight: 52, backgroundColor: C.card, borderWidth: 1, borderColor: C.muted, borderRadius: R.control, paddingHorizontal: 16, ...F.body, fontSize: 18, color: C.ink },
  list: { backgroundColor: C.card, borderRadius: R.card, paddingHorizontal: 16 },
  deed: { minHeight: 56, flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 8 },
  line: { borderTopWidth: 1, borderTopColor: C.line },
  box: { width: 24, height: 24, borderRadius: 6, borderWidth: 2, borderColor: C.muted, alignItems: 'center', justifyContent: 'center' },
});
