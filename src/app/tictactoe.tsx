import { Image } from 'expo-image';
import { useEffect, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Button, Chips, Page, thud, tick, Txt } from '../components/ui';
import { STICKERS } from '../data/art';
import { isFull, put, santaMove, winLine, type Board, type Level } from '../lib/ttt';
import { C, GUTTER, R } from '../theme';

const EMPTY: Board = Array(9).fill(null);
/** Crossed candy canes are the cross, Santa's round face is the nought. */
const ART = { child: STICKERS.find((x) => x.id === 'fun-10')!.src, santa: require('../../assets/art/santa.webp') };
const ROWS = ['top', 'middle', 'bottom'], COLS = ['left', 'centre', 'right'];

export default function TicTacToe() {
  const [board, setBoard] = useState(EMPTY);
  const [turn, setTurn] = useState<'child' | 'santa'>('child');
  const [first, setFirst] = useState<'child' | 'santa'>('child');
  const [level, setLevel] = useState<Level>('easy');
  const [wins, setWins] = useState({ child: 0, santa: 0 });
  const line = winLine(board);
  const winner = line ? board[line[0]] : null;
  const over = !!winner || isFull(board);

  const play = (i: number, who: 'child' | 'santa') => {
    const next = put(board, i, who);
    setBoard(next); setTurn(who === 'child' ? 'santa' : 'child');
    if (winLine(next)) { setWins((w) => ({ ...w, [who]: w[who] + 1 })); thud(); } else tick();
  };
  useEffect(() => {
    if (turn !== 'santa' || over) return;
    const t = setTimeout(() => play(santaMove(board, level), 'santa'), 650);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- play only reads the board, which is listed
  }, [turn, board, over, level]);

  const again = () => { const f = first === 'child' ? 'santa' : 'child'; setFirst(f); setTurn(f); setBoard(EMPTY); };
  const restart = (l: Level) => { setLevel(l); setBoard(EMPTY); setTurn('child'); setFirst('child'); setWins({ child: 0, santa: 0 }); };
  const status = winner === 'child' ? 'You beat Santa' : winner === 'santa' ? 'Santa got this one' : over ? 'Nobody wins this time' : turn === 'child' ? 'Your turn' : 'Santa is thinking';
  return (
    <Page title="Noughts and crosses" footer={<Button label={over ? 'Play again' : 'Start over'} icon="refresh" tone={over ? 'red' : 'quiet'} onPress={again} />}>
      <View style={{ marginHorizontal: -GUTTER }}><Chips options={[{ id: 'easy', label: 'Easy' }, { id: 'medium', label: 'Medium' }, { id: 'hard', label: 'Hard' }]} value={level} onChange={restart} /></View>
      <View style={s.score}>
        <Side art={ART.child} name="You" wins={wins.child} on={turn === 'child' && !over} />
        <Side art={ART.santa} name="Santa" wins={wins.santa} on={turn === 'santa' && !over} />
      </View>
      <View style={s.board}>
        {board.map((m, i) => (
          <Pressable key={i} accessibilityRole="button" accessibilityLabel={`${ROWS[Math.floor(i / 3)]} ${COLS[i % 3]}, ${m === 'child' ? 'you' : m === 'santa' ? 'Santa' : 'empty'}`}
            disabled={!!m || over || turn !== 'child'} onPress={() => play(i, 'child')}
            style={({ pressed }) => [s.cell, pressed && { backgroundColor: C.raised }, line?.includes(i) && { backgroundColor: '#FBE3DF' }]}>
            {m && <Image source={ART[m]} style={{ width: '76%', height: '76%' }} contentFit="contain" />}
          </Pressable>
        ))}
      </View>
      <View accessibilityLiveRegion="polite"><Txt v="title" style={{ textAlign: 'center', marginTop: 20 }}>{status}</Txt></View>
    </Page>
  );
}

const Side = ({ art, name, wins, on }: { art: number; name: string; wins: number; on: boolean }) => (
  <View style={[s.side, { borderColor: on ? C.ink : 'transparent' }]}>
    <Image source={art} style={{ width: 36, height: 36 }} contentFit="contain" />
    <Txt v="label" style={{ flex: 1 }}>{name}</Txt>
    <Txt v="heading" accessibilityRole="text" style={{ fontVariant: ['tabular-nums'] }}>{wins}</Txt>
  </View>
);

const s = StyleSheet.create({
  score: { flexDirection: 'row', gap: 12, marginVertical: 20 },
  side: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: C.card, borderRadius: R.control, borderWidth: 2, paddingHorizontal: 12, minHeight: 56 },
  board: { width: '100%', maxWidth: 400, alignSelf: 'center', aspectRatio: 1, flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', alignContent: 'space-between' },
  cell: { width: '32%', height: '32%', backgroundColor: C.card, borderRadius: R.card, alignItems: 'center', justifyContent: 'center' },
});
