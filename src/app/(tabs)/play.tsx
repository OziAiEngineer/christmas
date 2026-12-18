import { Image } from 'expo-image';
import { router, type Href } from 'expo-router';
import { Row, TabPage } from '../../components/ui';
import { STICKERS, TEMPLATES } from '../../data/art';
import { T } from '../../lib/lang';

const sticker = (id: string) => STICKERS.find((x) => x.id === id)!.src;
const ROOMS: { art: number; title: string; note: string; href: Href }[] = [
  { art: sticker('decor-27'), title: T.play.quiz, note: T.play.quizNote, href: '/quiz' },
  { art: sticker('fun-10'), title: T.play.ttt, note: T.play.tttNote, href: '/tictactoe' },
  { art: sticker('decor-76'), title: T.play.stories, note: T.play.storiesNote, href: '/stories' },
  { art: sticker('fun-37'), title: T.play.wishes, note: T.play.wishesNote, href: '/wishes' },
  { art: TEMPLATES.find((t) => t.id === 'letter-03')!.src, title: T.play.wallpapers, note: T.play.wallpapersNote, href: '/wallpapers' },
];

export default function Play() {
  return (
    <TabPage title={T.play.title}>
      {ROOMS.map((r, i) => (
        <Row key={r.title} art={<Image source={r.art} style={{ width: 64, height: 64 }} contentFit="contain" />} title={r.title} note={r.note} onPress={() => router.push(r.href)} last={i === ROOMS.length - 1} />
      ))}
    </TabPage>
  );
}
