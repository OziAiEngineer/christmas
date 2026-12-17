import { Image } from 'expo-image';
import { router, type Href } from 'expo-router';
import { Row, TabPage } from '../../components/ui';
import { STICKERS, TEMPLATES } from '../../data/art';

const sticker = (id: string) => STICKERS.find((x) => x.id === id)!.src;
const ROOMS: { art: number; title: string; note: string; href: Href }[] = [
  { art: sticker('decor-27'), title: 'Christmas quiz', note: 'Eight questions, different every time', href: '/quiz' },
  { art: sticker('fun-10'), title: 'Noughts and crosses', note: 'Play against Santa. On hard he never loses', href: '/tictactoe' },
  { art: sticker('decor-76'), title: 'Bedtime stories', note: 'Four short ones. Santa can read them aloud', href: '/stories' },
  { art: sticker('fun-37'), title: 'Wishes', note: 'Lines to send, or to put on a card', href: '/wishes' },
  { art: TEMPLATES.find((t) => t.id === 'letter-03')!.src, title: 'Wallpapers', note: 'Twenty-four for your phone', href: '/wallpapers' },
];

export default function Play() {
  return (
    <TabPage title="Play">
      {ROOMS.map((r, i) => (
        <Row key={r.title} art={<Image source={r.art} style={{ width: 64, height: 64 }} contentFit="contain" />} title={r.title} note={r.note} onPress={() => router.push(r.href)} last={i === ROOMS.length - 1} />
      ))}
    </TabPage>
  );
}
