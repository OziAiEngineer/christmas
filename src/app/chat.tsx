import { Image } from 'expo-image';
import { useEffect, useRef, useState } from 'react';
import { FlatList, KeyboardAvoidingView, Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { IconButton, TopBar, Txt } from '../components/ui';
import { answer, CHAT, fill } from '../data/santa';
import { getState } from '../lib/store';
import { C, F, GUTTER, MAX_W, R } from '../theme';

type Line = { id: number; from: 'santa' | 'me'; text: string };
const QUESTIONS = CHAT.flatMap((c) => (c.ask ? [c.ask] : []));

export default function Chat() {
  const [lines, setLines] = useState<Line[]>(() => [{ id: 0, from: 'santa', text: fill('Ho ho ho, {name}! I have my tea and five minutes to spare. What would you like to know?', getState()) }]);
  const [typing, setTyping] = useState(false);
  const [draft, setDraft] = useState('');
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const { bottom } = useSafeAreaInsets();
  useEffect(() => () => clearTimeout(timer.current), []);

  const send = (raw: string) => {
    const text = raw.trim();
    if (!text || typing) return;
    setDraft('');
    setLines((l) => [{ id: l.length, from: 'me', text }, ...l]);
    setTyping(true);
    const reply = fill(answer(text), getState());
    timer.current = setTimeout(() => { setTyping(false); setLines((l) => [{ id: l.length, from: 'santa', text: reply }, ...l]); }, 900 + reply.length * 8);
  };
  return (
    <KeyboardAvoidingView behavior="padding" style={{ flex: 1, backgroundColor: C.page }}>
      <TopBar title="Santa" right={<Image source={require('../../assets/art/santa.webp')} style={{ width: 44, height: 44, marginRight: 12 }} contentFit="contain" />} />
      <FlatList inverted data={lines} keyExtractor={(l) => String(l.id)} style={{ flex: 1 }} contentContainerStyle={s.list} keyboardShouldPersistTaps="handled"
        ListHeaderComponent={typing ? <View style={[s.bubble, s.santa]}><Txt v="small">Santa is writing</Txt></View> : undefined}
        renderItem={({ item }) => (
          <View style={[s.bubble, item.from === 'me' ? s.me : s.santa]}><Txt color={item.from === 'me' ? C.onRed : C.ink}>{item.text}</Txt></View>
        )} />
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ flexGrow: 0, flexShrink: 0 }} contentContainerStyle={{ gap: 8, paddingHorizontal: GUTTER, paddingVertical: 8 }} keyboardShouldPersistTaps="handled">
        {QUESTIONS.map((q) => (
          <Pressable key={q} accessibilityRole="button" disabled={typing} onPress={() => send(q)} style={({ pressed }) => [s.ask, pressed && { backgroundColor: C.raised }]}><Txt v="small" color={C.ink}>{q}</Txt></Pressable>
        ))}
      </ScrollView>
      <View style={[s.bar, { paddingBottom: bottom + 8 }]}>
        <TextInput value={draft} onChangeText={setDraft} onSubmitEditing={() => send(draft)} submitBehavior="submit" returnKeyType="send" placeholder="Write to Santa" placeholderTextColor={C.muted} accessibilityLabel="Your question" maxLength={200} style={s.input} />
        <IconButton name="send" label="Send" bg={C.red} color={C.onRed} disabled={!draft.trim() || typing} onPress={() => send(draft)} />
      </View>
    </KeyboardAvoidingView>
  );
}

const s = StyleSheet.create({
  list: { padding: GUTTER, gap: 8, width: '100%', maxWidth: MAX_W, alignSelf: 'center' },
  bubble: { maxWidth: '82%', paddingHorizontal: 16, paddingVertical: 10, borderRadius: R.card },
  santa: { alignSelf: 'flex-start', backgroundColor: C.card, borderBottomLeftRadius: 4 },
  me: { alignSelf: 'flex-end', backgroundColor: C.red, borderBottomRightRadius: 4 },
  ask: { minHeight: 48, paddingHorizontal: 14, justifyContent: 'center', borderRadius: R.control, borderWidth: 1, borderColor: C.line, backgroundColor: C.card },
  bar: { flexDirection: 'row', gap: 8, paddingHorizontal: GUTTER, paddingTop: 4, width: '100%', maxWidth: MAX_W, alignSelf: 'center' },
  input: { flex: 1, minHeight: 48, borderRadius: 24, backgroundColor: C.card, borderWidth: 1, borderColor: C.muted, paddingHorizontal: 18, fontFamily: F.body, fontSize: 16, color: C.ink },
});
