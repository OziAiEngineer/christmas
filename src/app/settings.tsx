import Constants from 'expo-constants';
import { router } from 'expo-router';
import { Pressable, StyleSheet, TextInput, View } from 'react-native';
import { Button, Icon, Page, Txt } from '../components/ui';
import { LANG, T } from '../lib/lang';
import { hush, say } from '../lib/say';
import { named, setState, useStore } from '../lib/store';
import { C, F, R } from '../theme';

export default function Settings() {
  const { name, town } = useStore();
  const field = (label: string, value: string, hint: string, save: (v: string) => void) => (
    <View style={{ gap: 8 }}>
      <Txt v="label">{label}</Txt>
      <TextInput value={value} onChangeText={save} accessibilityLabel={label} placeholder={hint} placeholderTextColor={C.muted} maxLength={30} autoCapitalize="words" returnKeyType="done" style={s.input} />
    </View>
  );
  return (
    <Page title={T.settings.title}>
      <Pressable accessibilityRole="button" onPress={() => router.push('/language')} style={({ pressed }) => [s.language, pressed && { backgroundColor: C.raised }]}>
        <Txt v="label" style={{ flex: 1 }}>{T.settings.language}</Txt>
        <Txt>{LANG.name}</Txt>
        <Icon name="chevron-right" color={C.muted} />
      </Pressable>
      <View style={{ gap: 20 }}>
        {field(T.settings.name, name, T.settings.firstName, (v) => setState({ name: v }))}
        {field(T.settings.town, town, T.settings.townHint, (v) => setState({ town: v }))}
        <Txt v="small">{T.settings.note}</Txt>
      </View>

      <Txt v="heading" style={s.head}>{T.settings.voice}</Txt>
      <Txt>{T.settings.voiceNote}</Txt>
      <Button label={T.settings.hear} icon="volume" tone="quiet" style={{ alignSelf: 'flex-start', marginTop: 12 }} onPress={() => { hush(); say(named(T.settings.sample)); }} />

      <Txt v="heading" style={s.head}>{T.settings.parents}</Txt>
      <Txt>{T.settings.parentsNote}</Txt>
      <Txt style={{ marginTop: 12 }}>{T.settings.adsNote}</Txt>

      <Txt v="heading" style={s.head}>{T.settings.thanks}</Txt>
      <Txt v="small">{T.settings.thanksNote}</Txt>
      <Txt v="small" style={{ marginTop: 12 }}>{T.settings.version(Constants.expoConfig?.version ?? '')}</Txt>
    </Page>
  );
}

const s = StyleSheet.create({
  input: { minHeight: 52, backgroundColor: C.card, borderWidth: 1, borderColor: C.muted, borderRadius: R.control, paddingHorizontal: 16, ...F.body, fontSize: 18, color: C.ink },
  language: { flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 56, paddingHorizontal: 16, marginBottom: 28, backgroundColor: C.card, borderRadius: R.card },
  head: { marginTop: 32, marginBottom: 8 },
});
