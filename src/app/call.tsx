import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, Pressable, StyleSheet, TextInput, View } from 'react-native';
import { Button, Chips, Icon, Page, tick, Txt } from '../components/ui';
import { planCall } from '../lib/calls';
import { T } from '../lib/lang';
import { hasVoice } from '../lib/say';
import { setState, useStore, type TopicId } from '../lib/store';
import { C, F, GUTTER, R } from '../theme';

const TOPICS = Object.entries(T.topics) as [TopicId, { label: string }][];
const WHEN = [
  { id: '0', label: T.call.now }, { id: '30', label: T.call.in30s }, { id: '300', label: T.call.in5m }, { id: '1800', label: T.call.in30m }, { id: '7200', label: T.call.in2h },
] as const;

export default function CallSetup() {
  const params = useLocalSearchParams<{ video?: string }>();
  const { name } = useStore();
  const [video, setVideo] = useState(params.video === '1');
  const [topic, setTopic] = useState<TopicId>('hello');
  const [when, setWhen] = useState<(typeof WHEN)[number]['id']>('0');
  const [busy, setBusy] = useState(false);
  const [silent, setSilent] = useState(false);
  useEffect(() => { hasVoice().then((yes) => setSilent(!yes)); }, []);

  async function start() {
    setBusy(true);
    const wait = Number(when) * 1000;
    const { notified } = await planCall({ at: Date.now() + wait, video, topic }).catch(() => ({ notified: false }));
    setBusy(false);
    if (!wait) return; // the root layout rings straight away
    router.dismissTo('/santa'); // where the waiting call is shown
    if (!notified) Alert.alert(T.call.keepOpen, T.call.keepOpenNote);
  }

  return (
    <Page title={T.call.title} footer={<Button label={when === '0' ? T.call.ring : T.call.plan} icon={when === '0' ? 'phone-call' : 'clock'} disabled={busy} onPress={start} />}>
      <Txt v="label" style={{ marginBottom: 8 }}>{T.call.who}</Txt>
      <TextInput value={name} onChangeText={(v) => setState({ name: v })} accessibilityLabel={T.call.name} placeholder={T.call.firstName} placeholderTextColor={C.muted} maxLength={30} autoCapitalize="words" returnKeyType="done" style={s.input} />
      <Txt v="small" style={{ marginTop: 8 }}>{T.call.whoNote}</Txt>

      <Txt v="label" style={s.gap}>{T.call.about}</Txt>
      <View style={s.list}>
        {TOPICS.map(([id, { label }], i) => (
          <Pressable key={id} accessibilityRole="radio" accessibilityState={{ checked: topic === id }} onPress={() => { tick(); setTopic(id); }} style={[s.option, i > 0 && s.line]}>
            <Txt color={C.ink} style={{ flex: 1 }}>{label}</Txt>
            {topic === id && <Icon name="check" color={C.red} />}
          </Pressable>
        ))}
      </View>

      <Txt v="label" style={s.gap}>{T.call.how}</Txt>
      <View style={s.bleed}><Chips options={[{ id: 'voice', label: T.call.voice }, { id: 'video', label: T.call.video }]} value={video ? 'video' : 'voice'} onChange={(v) => setVideo(v === 'video')} /></View>
      {video && <Txt v="small" style={{ marginTop: 8 }}>{T.call.videoNote}</Txt>}
      {silent && <Txt v="small" style={{ marginTop: 8 }}>{T.call.noVoice}</Txt>}

      <Txt v="label" style={s.gap}>{T.call.when}</Txt>
      <View style={s.bleed}><Chips options={WHEN} value={when} onChange={setWhen} /></View>
      {when !== '0' && <Txt v="small" style={{ marginTop: 8 }}>{T.call.laterNote}</Txt>}
    </Page>
  );
}

const s = StyleSheet.create({
  input: { minHeight: 52, backgroundColor: C.card, borderWidth: 1, borderColor: C.muted, borderRadius: R.control, paddingHorizontal: 16, ...F.body, fontSize: 18, color: C.ink },
  gap: { marginTop: 28, marginBottom: 12 },
  bleed: { marginHorizontal: -GUTTER },
  list: { backgroundColor: C.card, borderRadius: R.card, paddingHorizontal: 16 },
  option: { minHeight: 52, flexDirection: 'row', alignItems: 'center', gap: 12 },
  line: { borderTopWidth: 1, borderTopColor: C.line },
});
