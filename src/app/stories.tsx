import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { Button, Page, Row, Txt } from '../components/ui';
import { STICKERS } from '../data/art';
import { T } from '../lib/lang';
import { hush, say } from '../lib/say';
import { C } from '../theme';

const STORIES = [{ id: 'lantern', art: 'decor-76' }, { id: 'mitten', art: 'fun-16' }, { id: 'elf', art: 'fun-29' }, { id: 'post', art: 'fun-37' }].map((x, i) => ({ ...x, ...T.stories.list[i] }));
const art = (id: string) => STICKERS.find((x) => x.id === id)?.src;

export default function Stories() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const story = STORIES.find((x) => x.id === id);
  if (story) return <Story key={story.id} story={story} />;
  return (
    <Page title={T.play.stories}>
      {STORIES.map((x, i) => (
        <Row key={x.id} art={<Image source={art(x.art)} style={{ width: 64, height: 64 }} contentFit="contain" />} title={x.title} note={x.note}
          onPress={() => router.push({ pathname: '/stories', params: { id: x.id } })} last={i === STORIES.length - 1} />
      ))}
    </Page>
  );
}

function Story({ story }: { story: (typeof STORIES)[number] }) {
  const [reading, setReading] = useState<number | null>(null);
  const run = useRef(0);
  useEffect(() => () => { run.current++; hush(); }, []);

  const toggle = async () => {
    const mine = ++run.current;
    if (reading !== null) { hush(); setReading(null); return; }
    for (let i = 0; i < story.text.length; i++) {
      setReading(i);
      await say(story.text[i]);
      if (run.current !== mine) return;
    }
    setReading(null);
  };
  return (
    <Page title={T.play.stories} footer={<Button label={reading === null ? T.stories.read : T.stories.stop} icon={reading === null ? 'volume' : 'player-stop'} tone={reading === null ? 'red' : 'quiet'} onPress={toggle} />}>
      <Image source={art(story.art)} style={{ width: 132, height: 132, marginBottom: 16 }} contentFit="contain" />
      <Txt v="hero" style={{ marginBottom: 16 }}>{story.title}</Txt>
      {story.text.map((p, i) => (
        <Txt key={i} color={reading === null || reading === i ? C.ink : C.muted} style={{ fontSize: 19, lineHeight: 30, marginBottom: 16 }}>{p}</Txt>
      ))}
    </Page>
  );
}
