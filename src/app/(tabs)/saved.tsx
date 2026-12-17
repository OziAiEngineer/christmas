import { Image } from 'expo-image';
import { router, useFocusEffect } from 'expo-router';
import { useCallback, useState } from 'react';
import { FlatList, Pressable, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Stamp } from '../../components/stamp';
import { Button, Txt } from '../../components/ui';
import { STICKERS } from '../../data/art';
import { listSaved, type Saved } from '../../lib/saved';
import { C, GUTTER } from '../../theme';

export default function SavedTab() {
  const [items, setItems] = useState<Saved[]>([]);
  useFocusEffect(useCallback(() => setItems(listSaved()), []));
  const { top } = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const columns = width >= 900 ? 5 : width >= 600 ? 4 : 3;
  const cell = Math.floor((width - GUTTER * 2 - 12 * (columns - 1)) / columns);
  return (
    <FlatList key={columns} numColumns={columns} style={{ flex: 1, backgroundColor: C.page }} data={items} keyExtractor={(i) => i.name}
      contentContainerStyle={{ padding: GUTTER, paddingTop: top + 20, gap: 12, flexGrow: 1 }} columnWrapperStyle={{ gap: 12, alignItems: 'flex-start' }}
      ListHeaderComponent={<Txt v="hero" style={{ marginBottom: 8 }}>Saved</Txt>}
      ListEmptyComponent={
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12, paddingBottom: 48 }}>
          <Image source={STICKERS.find((x) => x.id === 'fun-37')!.src} style={{ width: 168, height: 110 }} contentFit="contain" />
          <Txt v="title">Nothing here yet</Txt>
          <Txt style={{ textAlign: 'center', maxWidth: 280 }}>Cards, photos and letters you save will wait here</Txt>
          <Button label="Make a photo card" onPress={() => router.navigate('/make')} style={{ marginTop: 8 }} />
        </View>
      }
      renderItem={({ item, index }) => (
        <Pressable accessibilityRole="button" accessibilityLabel={`${index + 1} of ${items.length}, saved ${item.date.toLocaleDateString()}`} onPress={() => router.push({ pathname: '/view', params: { name: item.name } })}>
          <Stamp width={cell} height={Math.round((cell - 12) * (item.tall ? 1920 / 1080 : 4 / 3)) + 12} margin={6}>
            <Image source={{ uri: item.uri }} style={{ flex: 1 }} contentFit="cover" recyclingKey={item.name} />
          </Stamp>
        </Pressable>
      )} />
  );
}
