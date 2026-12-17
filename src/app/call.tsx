import { router, useLocalSearchParams } from 'expo-router';
import { useState } from 'react';
import { Alert, Pressable, StyleSheet, TextInput, View } from 'react-native';
import { Button, Chips, Icon, Page, tick, Txt } from '../components/ui';
import { TOPICS, type TopicId } from '../data/santa';
import { planCall } from '../lib/calls';
import { setState, useStore } from '../lib/store';
import { C, F, GUTTER, R } from '../theme';

const WHEN = [
  { id: '0', label: 'Now' }, { id: '30', label: 'In 30 seconds' }, { id: '300', label: 'In 5 minutes' }, { id: '1800', label: 'In half an hour' }, { id: '7200', label: 'In 2 hours' },
] as const;

export default function CallSetup() {
  const params = useLocalSearchParams<{ video?: string }>();
  const { name } = useStore();
  const [video, setVideo] = useState(params.video === '1');
  const [topic, setTopic] = useState<TopicId>('hello');
  const [when, setWhen] = useState<(typeof WHEN)[number]['id']>('0');
  const [busy, setBusy] = useState(false);

  async function start() {
    setBusy(true);
    const wait = Number(when) * 1000;
    const { notified } = await planCall({ at: Date.now() + wait, video, topic }).catch(() => ({ notified: false }));
    setBusy(false);
    if (!wait) return; // the root layout rings straight away
    router.dismissTo('/santa'); // where the waiting call is shown
    if (!notified) Alert.alert('Keep Sleigh Post open', 'Notifications are off, so Santa can only ring while the app is on the screen.');
  }

  return (
    <Page title="Call from Santa" footer={<Button label={when === '0' ? 'Ring now' : 'Plan the call'} icon={when === '0' ? 'phone-call' : 'clock'} disabled={busy} onPress={start} />}>
      <Txt v="label" style={{ marginBottom: 8 }}>Who is Santa calling?</Txt>
      <TextInput value={name} onChangeText={(v) => setState({ name: v })} accessibilityLabel="Child’s name" placeholder="First name" placeholderTextColor={C.muted} maxLength={30} autoCapitalize="words" returnKeyType="done" style={s.input} />
      <Txt v="small" style={{ marginTop: 8 }}>He says it out loud. It stays on this phone</Txt>

      <Txt v="label" style={s.gap}>What should he talk about?</Txt>
      <View style={s.list}>
        {TOPICS.map((t, i) => (
          <Pressable key={t.id} accessibilityRole="radio" accessibilityState={{ checked: topic === t.id }} onPress={() => { tick(); setTopic(t.id); }} style={[s.option, i > 0 && s.line]}>
            <Txt color={C.ink} style={{ flex: 1 }}>{t.label}</Txt>
            {topic === t.id && <Icon name="check" color={C.red} />}
          </Pressable>
        ))}
      </View>

      <Txt v="label" style={s.gap}>Voice or video?</Txt>
      <View style={s.bleed}><Chips options={[{ id: 'voice', label: 'Voice' }, { id: 'video', label: 'Video' }]} value={video ? 'video' : 'voice'} onChange={(v) => setVideo(v === 'video')} /></View>
      {video && <Txt v="small" style={{ marginTop: 8 }}>Santa is a cartoon, and your child sees themselves in the corner. Nothing is recorded</Txt>}

      <Txt v="label" style={s.gap}>When?</Txt>
      <View style={s.bleed}><Chips options={WHEN} value={when} onChange={setWhen} /></View>
      {when !== '0' && <Txt v="small" style={{ marginTop: 8 }}>Right on time while the app is open. If it is closed you get a notification, which can be a few minutes late</Txt>}
    </Page>
  );
}

const s = StyleSheet.create({
  input: { minHeight: 52, backgroundColor: C.card, borderWidth: 1, borderColor: C.muted, borderRadius: R.control, paddingHorizontal: 16, fontFamily: F.body, fontSize: 18, color: C.ink },
  gap: { marginTop: 28, marginBottom: 12 },
  bleed: { marginHorizontal: -GUTTER },
  list: { backgroundColor: C.card, borderRadius: R.card, paddingHorizontal: 16 },
  option: { minHeight: 52, flexDirection: 'row', alignItems: 'center', gap: 12 },
  line: { borderTopWidth: 1, borderTopColor: C.line },
});
