import { Image } from 'expo-image';
import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Postmark, Stamp } from '../components/stamp';
import { Button, goBack, IconButton, thud, TopBar, Txt } from '../components/ui';
import { dayOf, T } from '../lib/lang';
import { canSetWallpaper, findSaved, removeSaved, setWallpaper, share, toGallery } from '../lib/saved';
import { C, GUTTER, MAX_W } from '../theme';

export default function ViewSaved() {
  const { name, fresh } = useLocalSearchParams<{ name: string; fresh?: string }>();
  const [item] = useState(() => findSaved(name));
  const [inGallery, setInGallery] = useState(false);
  const [room, setRoom] = useState({ w: 0, h: 0 });
  const { bottom } = useSafeAreaInsets();
  const still = useReducedMotion();
  const ink = useSharedValue(fresh && !still ? 0 : 1);

  // A new card gets cancelled like real post: the mark comes down once, with a thud.
  useEffect(() => {
    if (!fresh || still) return;
    ink.value = withDelay(350, withTiming(1, { duration: 260, easing: Easing.bezier(0.22, 1, 0.36, 1) }));
    const t = setTimeout(thud, 480);
    return () => clearTimeout(t);
  }, [fresh, still, ink]);
  const mark = useAnimatedStyle(() => ({ opacity: ink.value, transform: [{ rotate: '-12deg' }, { scale: 1.5 - 0.5 * ink.value }] }));

  if (!item) {
    return (
      <View style={{ flex: 1, backgroundColor: C.page }}>
        <TopBar title={T.saved.title} />
        <Txt style={{ padding: GUTTER }}>{T.view.deleted}</Txt>
      </View>
    );
  }
  const ratio = item.tall ? 1920 / 1080 : 4 / 3;
  const width = Math.floor(Math.min(room.w, (room.h - 24) / ratio));
  const oops = () => Alert.alert(T.wallpapers.failed, T.tryAgain);
  const remove = () =>
    Alert.alert(T.view.deleteAsk, T.view.deleteNote, [
      { text: T.view.keep, style: 'cancel' },
      { text: T.view.delete, style: 'destructive', onPress: () => { removeSaved(item.name); goBack(); } },
    ]);
  const gallery = () =>
    toGallery(item.uri).then((ok) => (ok ? setInGallery(true) : Alert.alert(T.view.noAccess, T.view.noAccessNote)), oops);

  return (
    <View style={{ flex: 1, backgroundColor: C.page }}>
      <TopBar title={fresh ? T.view.ready : dayOf(item.date)} right={<IconButton name="trash" label={T.view.delete} onPress={remove} />} />
      <View style={{ flex: 1, marginHorizontal: 28, marginVertical: 16, justifyContent: 'center' }} onLayout={(e) => setRoom({ w: e.nativeEvent.layout.width, h: e.nativeEvent.layout.height })}>
        {width > 0 && (
          <View style={{ alignSelf: 'center' }}>
            <Stamp width={width} height={Math.round((width - 20) * ratio) + 20} margin={10}>
              <Image source={{ uri: item.uri }} style={{ flex: 1 }} contentFit="cover" accessibilityLabel={T.view.picture} />
            </Stamp>
            <Animated.View pointerEvents="none" style={[{ position: 'absolute', right: -12, top: -18 }, mark]}><Postmark size={84} date={item.date} opacity={0.85} /></Animated.View>
          </View>
        )}
      </View>
      <View style={{ width: '100%', maxWidth: MAX_W, alignSelf: 'center', paddingHorizontal: GUTTER, paddingBottom: bottom + 16, gap: 12 }}>
        <Button label={T.view.send} icon="send" onPress={() => share(item.uri).catch(oops)} />
        <View style={{ flexDirection: 'row', gap: 12 }}>
          <Button label={inGallery ? T.view.inGallery : T.view.gallery} icon={inGallery ? 'check' : 'download'} tone="quiet" disabled={inGallery} style={{ flex: 1 }} onPress={gallery} />
          {canSetWallpaper && <Button label={T.view.wallpaper} icon="device-mobile-star" tone="quiet" style={{ flex: 1 }} onPress={() => setWallpaper(item.uri).catch(oops)} />}
        </View>
      </View>
    </View>
  );
}
