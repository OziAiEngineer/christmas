import Constants from 'expo-constants';
import { StyleSheet, TextInput, View } from 'react-native';
import { Button, Page, Txt } from '../components/ui';
import { fill } from '../data/santa';
import { hush, say } from '../lib/say';
import { getState, setState, useStore } from '../lib/store';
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
    <Page title="Settings">
      <View style={{ gap: 20 }}>
        {field('Child’s name', name, 'First name', (v) => setState({ name: v }))}
        {field('Home town', town, 'Town or city', (v) => setState({ town: v }))}
        <Txt v="small">Used on calls, in chat and in letters. It never leaves this phone</Txt>
      </View>

      <Txt v="heading" style={s.head}>Santa’s voice</Txt>
      <Txt>Santa speaks with your phone’s own reading voice, so he sounds a little different on every phone. If you hear nothing, turn up the media volume.</Txt>
      <Button label="Hear him" icon="volume" tone="quiet" style={{ alignSelf: 'flex-start', marginTop: 12 }} onPress={() => { hush(); say(fill('Ho ho ho! Hello {name}, this is Santa.', getState())); }} />

      <Txt v="heading" style={s.head}>For parents</Txt>
      <Txt>Everything Santa says on calls and in chat was written in advance. Nobody is on the other end, and nothing your child types, says or photographs is sent anywhere. Pictures leave the phone only when you share them.</Txt>

      <Txt v="heading" style={s.head}>Thanks to</Txt>
      <Txt v="small">Tabler Icons, MIT licence. Map shapes by Natural Earth, public domain. Lettering from Google Fonts, SIL Open Font Licence.</Txt>
      <Txt v="small" style={{ marginTop: 12 }}>Version {Constants.expoConfig?.version}</Txt>
    </Page>
  );
}

const s = StyleSheet.create({
  input: { minHeight: 52, backgroundColor: C.card, borderWidth: 1, borderColor: C.muted, borderRadius: R.control, paddingHorizontal: 16, fontFamily: F.body, fontSize: 18, color: C.ink },
  head: { marginTop: 32, marginBottom: 8 },
});
