import { Image } from 'expo-image';
import { setStatusBarHidden } from 'expo-status-bar';
import { useContext, useEffect, useState } from 'react';
import { ActivityIndicator, Alert, FlatList, Modal, Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { loadImage, renderDoc } from '../components/artwork';
import { Button, IconButton, ScreenEdges, TopBar } from '../components/ui';
import { TEMPLATES, type Template } from '../data/art';
import { T } from '../lib/lang';
import { canSetWallpaper, setWallpaper, toCache, toGallery } from '../lib/saved';
import { C, GUTTER, R } from '../theme';

const PAPERS = TEMPLATES.filter((t) => t.kind === 'letter');

export default function Wallpapers() {
  const { width } = useWindowDimensions();
  const { bottom } = useSafeAreaInsets();
  const [open, setOpen] = useState<Template | null>(null);
  const columns = width >= 900 ? 5 : width >= 600 ? 4 : 3;
  const cell = Math.floor((width - GUTTER * 2 - 12 * (columns - 1)) / columns);
  return (
    <View style={{ flex: 1, backgroundColor: C.page }}>
      <TopBar title={T.play.wallpapers} />
      <FlatList key={columns} numColumns={columns} data={PAPERS} keyExtractor={(t) => t.id} initialNumToRender={12} contentContainerStyle={{ padding: GUTTER, paddingTop: 12, paddingBottom: bottom + 24, gap: 12 }} columnWrapperStyle={{ gap: 12 }}
        renderItem={({ item, index }) => (
          <Pressable accessibilityRole="button" accessibilityLabel={T.wallpapers.one(index + 1)} onPress={() => setOpen(item)} style={({ pressed }) => pressed && { opacity: 0.75 }}>
            <Image source={item.src} style={{ width: cell, height: Math.round((cell * 1920) / 1080), borderRadius: R.control }} contentFit="cover" recyclingKey={item.id} />
          </Pressable>
        )} />
      {open && <Preview t={open} onClose={() => setOpen(null)} />}
    </View>
  );
}

function Preview({ t, onClose }: { t: Template; onClose: () => void }) {
  const { top, bottom } = useContext(ScreenEdges);
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  useEffect(() => () => setStatusBarHidden(false), []); // the clock is unreadable on some wallpapers, so the preview hides it
  const run = (action: (uri: string) => Promise<unknown>) => async () => {
    setBusy(true);
    try {
      const art = await loadImage(t.src);
      if (!art) throw new Error('unreadable');
      await action(toCache(await renderDoc({ template: t, art, photo: null, filter: 'none', body: null, layers: [] }), `${t.id}.jpg`));
    } catch {
      Alert.alert(T.wallpapers.failed, T.tryAgain);
    } finally {
      setBusy(false);
    }
  };
  const keep = run(async (uri) => {
    if (await toGallery(uri)) setDone(true);
    else Alert.alert(T.view.noAccess, T.view.noAccessNote);
  });
  return (
    <Modal animationType="fade" onShow={() => setStatusBarHidden(true)} onRequestClose={onClose} statusBarTranslucent navigationBarTranslucent>
      <View style={{ flex: 1, backgroundColor: C.night }}>
        <Image source={t.src} style={StyleSheet.absoluteFill} contentFit="cover" accessibilityLabel={T.wallpapers.preview} />
        <View style={{ position: 'absolute', top: top + 8, left: 12 }}><IconButton name="x" label={T.close} bg={C.card} onPress={onClose} /></View>
        <View style={{ position: 'absolute', left: GUTTER, right: GUTTER, bottom: bottom + 20, gap: 12 }}>
          {busy && <ActivityIndicator color={C.ink} accessibilityLabel={T.wallpapers.working} />}
          {canSetWallpaper && <Button label={T.wallpapers.set} icon="device-mobile-star" disabled={busy} onPress={run(setWallpaper)} />}
          <Button label={done ? T.view.inGallery : T.view.gallery} icon={done ? 'check' : 'download'} tone="paper" disabled={busy || done} onPress={keep} />
        </View>
      </View>
    </Modal>
  );
}
