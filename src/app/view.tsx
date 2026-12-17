import { Image } from 'expo-image';
import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Alert, View } from 'react-native';
import Animated, { Easing, useAnimatedStyle, useReducedMotion, useSharedValue, withDelay, withTiming } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Postmark, Stamp } from '../components/stamp';
import { Button, goBack, IconButton, thud, TopBar, Txt } from '../components/ui';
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
        <TopBar title="Saved" />
        <Txt style={{ padding: GUTTER }}>This one has been deleted.</Txt>
      </View>
    );
  }
  const ratio = item.tall ? 1920 / 1080 : 4 / 3;
  const width = Math.floor(Math.min(room.w, (room.h - 24) / ratio));
  const oops = (what: string) => () => Alert.alert(`${what} did not work`, 'Please try again.');
  const remove = () =>
    Alert.alert('Delete this?', 'It will be gone from Sleigh Post. Copies in your gallery stay.', [
      { text: 'Keep it', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => { removeSaved(item.name); goBack(); } },
    ]);
  const gallery = () =>
    toGallery(item.uri).then((ok) => (ok ? setInGallery(true) : Alert.alert('No access to your photos', 'Allow it for Sleigh Post in your phone’s settings.')), oops('Saving'));

  return (
    <View style={{ flex: 1, backgroundColor: C.page }}>
      <TopBar title={fresh ? 'Ready to post' : item.date.toLocaleDateString([], { day: 'numeric', month: 'long' })} right={<IconButton name="trash" label="Delete" onPress={remove} />} />
      <View style={{ flex: 1, marginHorizontal: 28, marginVertical: 16, justifyContent: 'center' }} onLayout={(e) => setRoom({ w: e.nativeEvent.layout.width, h: e.nativeEvent.layout.height })}>
        {width > 0 && (
          <View style={{ alignSelf: 'center' }}>
            <Stamp width={width} height={Math.round((width - 20) * ratio) + 20} margin={10}>
              <Image source={{ uri: item.uri }} style={{ flex: 1 }} contentFit="cover" accessibilityLabel="Your saved picture" />
            </Stamp>
            <Animated.View pointerEvents="none" style={[{ position: 'absolute', right: -12, top: -18 }, mark]}><Postmark size={84} date={item.date} opacity={0.85} /></Animated.View>
          </View>
        )}
      </View>
      <View style={{ width: '100%', maxWidth: MAX_W, alignSelf: 'center', paddingHorizontal: GUTTER, paddingBottom: bottom + 16, gap: 12 }}>
        <Button label="Send it" icon="send" onPress={() => share(item.uri).catch(oops('Sharing'))} />
        <View style={{ flexDirection: 'row', gap: 12 }}>
          <Button label={inGallery ? 'In your gallery' : 'Save to gallery'} icon={inGallery ? 'check' : 'download'} tone="quiet" disabled={inGallery} style={{ flex: 1 }} onPress={gallery} />
          {canSetWallpaper && <Button label="Wallpaper" icon="device-mobile-star" tone="quiet" style={{ flex: 1 }} onPress={() => setWallpaper(item.uri).catch(oops('Setting the wallpaper'))} />}
        </View>
      </View>
    </View>
  );
}
