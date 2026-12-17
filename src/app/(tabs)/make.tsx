import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { useRef } from 'react';
import { FlatList, Pressable, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { takesPhoto } from '../../components/artwork';
import { Stamp } from '../../components/stamp';
import { Chips, Icon, Txt } from '../../components/ui';
import { TEMPLATES, type Template, type TemplateKind } from '../../data/art';
import { C, GUTTER } from '../../theme';

export const KINDS: { id: TemplateKind; label: string; note: string }[] = [
  { id: 'frame', label: 'Frames', note: 'Your photo goes inside the frame' },
  { id: 'face', label: 'Faces', note: 'Put your face on a gingerbread man, a snowman or a reindeer' },
  { id: 'border', label: 'Borders', note: 'Decorations around the edge of a full photo' },
  { id: 'card', label: 'Cards', note: 'Write a message, no photo needed' },
  { id: 'letter', label: 'Letters', note: 'Paper for writing to Santa, or for his reply' },
];

export default function Make() {
  const params = useLocalSearchParams<{ kind?: TemplateKind }>();
  const kind = KINDS.find((k) => k.id === params.kind)?.id ?? 'frame';
  const { top } = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const list = useRef<FlatList<Template>>(null);
  const columns = width >= 900 ? 4 : width >= 600 ? 3 : 2;
  const cell = Math.floor((width - GUTTER * 2 - 16 * (columns - 1)) / columns);
  const tall = kind === 'letter' ? 1920 / 1080 : 4 / 3;
  const pick = (k: TemplateKind) => { router.setParams({ kind: k }); list.current?.scrollToOffset({ offset: 0, animated: false }); };
  return (
    <View style={{ flex: 1, backgroundColor: C.page, paddingTop: top + 20 }}>
      <Txt v="hero" style={{ paddingHorizontal: GUTTER, marginBottom: 16 }}>Make</Txt>
      <Chips options={KINDS} value={kind} onChange={pick} />
      <FlatList ref={list} key={columns} numColumns={columns} style={{ flex: 1, marginTop: 12 }}
        data={TEMPLATES.filter((t) => t.kind === kind)} keyExtractor={(t) => t.id} initialNumToRender={6} windowSize={5}
        contentContainerStyle={{ padding: GUTTER, paddingTop: 4, gap: 16 }} columnWrapperStyle={{ gap: 16 }}
        ListHeaderComponent={<Txt v="small">{KINDS.find((k) => k.id === kind)!.note}</Txt>}
        renderItem={({ item, index }) => (
          <Pressable accessibilityRole="button" accessibilityLabel={`${KINDS.find((k) => k.id === kind)!.label}, design ${index + 1}`}
            onPress={() => router.push({ pathname: '/editor', params: { template: item.id } })} style={({ pressed }) => pressed && { opacity: 0.75 }}>
            <Stamp width={cell} height={Math.round((cell - 16) * tall) + 16}><TemplateArt t={item} /></Stamp>
          </Pressable>
        )} />
    </View>
  );
}

/** The design, with a small photo mark sitting in its opening. */
export function TemplateArt({ t }: { t: Template }) {
  const [x, y, w, h] = t.box;
  return (
    <View style={{ flex: 1, backgroundColor: '#C9D6E3' }}>
      {takesPhoto(t.kind) && (
        <View style={{ position: 'absolute', left: `${x * 100}%`, top: `${y * 100}%`, width: `${w * 100}%`, height: `${h * 100}%`, alignItems: 'center', justifyContent: 'center' }}>
          <Icon name="photo-plus" size={24} color={C.ink2} />
        </View>
      )}
      <Image source={t.src} style={{ position: 'absolute', inset: 0 }} contentFit="fill" recyclingKey={t.id} />
    </View>
  );
}
