import { CameraView, useCameraPermissions } from 'expo-camera';
import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import LottieView from 'lottie-react-native';
import { useEffect, useRef, useState } from 'react';
import { BackHandler, StyleSheet, View } from 'react-native';
import { useReducedMotion } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Button, Txt } from '../components/ui';
import { fill, TOPICS, type TopicId } from '../data/santa';
import { hush, say } from '../lib/say';
import { getState } from '../lib/store';
import { C, R } from '../theme';
import { RoundButton } from './ring';

/** Santa says a line, then waits for the child. "Your turn" ends after a pause or when they tap. */
const LISTEN_MS = 7000;

export default function Talk() {
  const { topic, video } = useLocalSearchParams<{ topic: TopicId; video: string }>();
  const isVideo = video === '1';
  const [lines] = useState(() => (TOPICS.find((t) => t.id === topic) ?? TOPICS[0]).lines.map((l) => fill(l, getState())));
  const [at, setAt] = useState(0);
  const [spoken, setSpoken] = useState(-1);
  const [seconds, setSeconds] = useState(0);
  const next = useRef(() => {});
  const still = useReducedMotion();
  const { top, bottom } = useSafeAreaInsets();
  const [camera, askCamera] = useCameraPermissions();
  const over = at >= lines.length;
  const talking = !over && spoken < at;

  const hangUp = () => (router.canGoBack() ? router.back() : router.replace('/santa'));
  // Ask once. A "no" must not bring the question straight back.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { if (isVideo && camera && !camera.granted && camera.canAskAgain) askCamera(); }, [isVideo, camera?.granted]);
  useEffect(() => {
    const clock = setInterval(() => setSeconds((n) => n + 1), 1000);
    const back = BackHandler.addEventListener('hardwareBackPress', () => { hangUp(); return true; });
    return () => { clearInterval(clock); back.remove(); hush(); };
  }, []);

  useEffect(() => {
    if (over) { const t = setTimeout(hangUp, 1200); return () => clearTimeout(t); }
    let live = true;
    let timer: ReturnType<typeof setTimeout>;
    next.current = () => { if (live) setAt(at + 1); };
    say(lines[at]).then(() => {
      if (!live) return;
      setSpoken(at);
      timer = setTimeout(() => next.current(), lines[at].includes('?') ? LISTEN_MS : 900);
    });
    return () => { live = false; clearTimeout(timer); };
  }, [at, over, lines]);

  const asking = !over && !talking && lines[at].includes('?');
  return (
    <View style={{ flex: 1, backgroundColor: isVideo ? '#AED7D5' : C.night }}>
      <StatusBar style={isVideo ? 'dark' : 'light'} />
      {isVideo && (
        <>
          <Image source={require('../../assets/art/letter/03.webp')} style={{ position: 'absolute', left: 0, right: 0, bottom: 0, height: '45%' }} contentFit="cover" contentPosition="bottom" />
          {camera?.granted && <View style={[s.me, { top: top + 16 }]}><CameraView facing="front" mirror style={{ flex: 1 }} /></View>}
        </>
      )}
      <View style={{ paddingTop: top + (isVideo ? 16 : 56), paddingHorizontal: 24, alignItems: isVideo ? 'flex-start' : 'center' }}>
        <Txt v="title" color={isVideo ? C.ink : C.onNight}>Santa Claus</Txt>
        <Txt color={isVideo ? C.ink : C.onNight2} style={{ fontVariant: ['tabular-nums'] }}>{over ? 'Call ended' : `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`}</Txt>
      </View>
      {!isVideo && (
        <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center' }}>
          <LottieView key={String(talking)} source={require('../../assets/media/calling.json')} autoPlay={talking && !still} loop style={{ width: 220, height: 220 }} />
        </View>
      )}
      {isVideo && (
        // Santa is small inside a large empty frame, so the frame runs past the screen and he stands on the caption.
        <View pointerEvents="none" style={{ flex: 1, alignItems: 'center', justifyContent: 'flex-end' }}>
          <LottieView source={require('../../assets/media/santa.json')} autoPlay={!still} loop style={{ width: 640, height: 640, marginBottom: -52 }} />
        </View>
      )}
      <View style={[s.foot, { paddingBottom: bottom + 28 }]}>
        <View style={s.caption} accessibilityLiveRegion="polite">
          <Txt color={C.onNight} style={{ fontSize: 18, lineHeight: 26 }}>{over ? 'Merry Christmas!' : lines[at]}</Txt>
          {asking && <Button label="Your turn. Tap when you have answered" tone="night" icon="microphone" onPress={() => next.current()} style={{ marginTop: 12 }} />}
        </View>
        <RoundButton name="phone-off" label="Hang up" color="#D23B32" onPress={hangUp} size={68} labelColor={isVideo ? C.ink : C.onNight} />
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  me: { position: 'absolute', right: 16, width: 108, height: 148, borderRadius: R.card, overflow: 'hidden', borderWidth: 3, borderColor: C.card, zIndex: 1 },
  foot: { alignItems: 'center', gap: 20, paddingHorizontal: 20 },
  caption: { alignSelf: 'stretch', maxWidth: 560, marginHorizontal: 'auto', width: '100%', backgroundColor: 'rgba(13,23,48,0.92)', borderRadius: R.card, padding: 16, borderWidth: 1, borderColor: C.nightLine },
});
