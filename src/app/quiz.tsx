import { Image } from 'expo-image';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Button, Icon, Page, thud, tick, Txt } from '../components/ui';
import { STICKERS } from '../data/art';
import { QUIZ } from '../data/quiz';
import { C, R } from '../theme';

const ROUND = 8;
const shuffle = <T,>(list: readonly T[]) => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};
const deal = () => shuffle(QUIZ).slice(0, ROUND).map((q) => ({ ...q, right: q.a[0], a: shuffle(q.a) }));

export default function Quiz() {
  const [round, setRound] = useState(deal);
  const [at, setAt] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);

  if (at >= round.length) {
    return (
      <Page title="Christmas quiz" footer={<Button label="Play again" icon="refresh" onPress={() => { setRound(deal()); setAt(0); setScore(0); setPicked(null); }} />}>
        <View style={{ alignItems: 'center', gap: 12, paddingTop: 32 }} accessibilityLiveRegion="polite">
          <Image source={STICKERS.find((x) => x.id === 'fun-13')!.src} style={{ width: 200, height: 200 }} contentFit="contain" />
          <Txt v="hero">{score} out of {round.length}</Txt>
          <Txt style={{ textAlign: 'center', maxWidth: 300 }}>{score === round.length ? 'Every single one. Santa would like you on his team' : score >= round.length / 2 ? 'The elves are impressed' : 'Now you know eight new things about Christmas'}</Txt>
        </View>
      </Page>
    );
  }
  const q = round[at];
  const pick = (a: string) => { setPicked(a); if (a === q.right) { setScore(score + 1); thud(); } else tick(); };
  return (
    <Page title="Christmas quiz" footer={<Button label={at + 1 === round.length ? 'See your score' : 'Next question'} disabled={!picked} onPress={() => { setAt(at + 1); setPicked(null); }} />}>
      <Txt v="small" style={{ fontVariant: ['tabular-nums'] }}>Question {at + 1} of {round.length}</Txt>
      <Txt v="title" style={{ marginTop: 8, marginBottom: 24, minHeight: 84 }}>{q.q}</Txt>
      <View style={{ gap: 12 }}>
        {q.a.map((a) => {
          const right = picked !== null && a === q.right, wrong = picked === a && a !== q.right;
          return (
            <Pressable key={a} accessibilityRole="button" accessibilityLabel={right ? `${a}, correct answer` : wrong ? `${a}, not this one` : a} accessibilityState={{ disabled: !!picked, selected: picked === a }} disabled={!!picked} onPress={() => pick(a)}
              style={({ pressed }) => [s.answer, pressed && { backgroundColor: C.raised }, right && { borderColor: C.good }, wrong && { borderColor: C.red }]}>
              <Txt v="label" style={{ flex: 1 }}>{a}</Txt>
              {right && <Icon name="check" color={C.good} />}
              {wrong && <Icon name="x" color={C.red} />}
            </Pressable>
          );
        })}
      </View>
      {picked && <View style={{ marginTop: 24, gap: 4 }} accessibilityLiveRegion="polite"><Txt v="label">{picked === q.right ? 'That is right' : `The answer: ${q.right}`}</Txt><Txt>{q.why}</Txt></View>}
    </Page>
  );
}

const s = StyleSheet.create({
  answer: { minHeight: 60, borderRadius: R.card, borderWidth: 2, borderColor: 'transparent', backgroundColor: C.card, paddingHorizontal: 20, paddingVertical: 12, flexDirection: 'row', alignItems: 'center', gap: 12 },
});
