import { useAudioPlayer } from 'expo-audio';
import { router } from 'expo-router';
import LottieView from 'lottie-react-native';
import { useEffect, useState } from 'react';
import { BackHandler, Platform, Pressable, StyleSheet, Vibration, View } from 'react-native';
import { useReducedMotion } from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Bars, Icon, Txt, type IconName } from '../components/ui';
import { cancelCall } from '../lib/calls';
import { T } from '../lib/lang';
import { getState } from '../lib/store';
import { C } from '../theme';

export default function Ring() {
  // The plan is used up the moment it rings, so it can never ring twice.
  const [plan] = useState(() => getState().call ?? { at: 0, video: false, topic: 'hello' as const });
  const player = useAudioPlayer(require('../../assets/media/jingle_bells.mp3'));
  const still = useReducedMotion();
  const { top, bottom } = useSafeAreaInsets();
  const leave = () => (router.canGoBack() ? router.back() : router.replace('/santa'));

  useEffect(() => {
    cancelCall();
    // eslint-disable-next-line react-hooks/immutability -- this is how expo-audio sets looping
    player.loop = true;
    player.play();
    if (Platform.OS !== 'web') Vibration.vibrate([0, 800, 1200], true);
    const back = BackHandler.addEventListener('hardwareBackPress', () => { leave(); return true; });
    const giveUp = setTimeout(leave, 45_000);
    return () => { Vibration.cancel(); back.remove(); clearTimeout(giveUp); };
  }, [player]);

  const answer = () => {
    player.pause();
    router.replace({ pathname: '/talk', params: { topic: plan.topic, video: plan.video ? '1' : '0' } });
  };
  return (
    <View style={[s.page, { paddingTop: top + 56, paddingBottom: bottom + 48 }]}>
      <Bars style="light" />
      <View style={{ alignItems: 'center', gap: 4 }}>
        <Txt color={C.onNight2}>{plan.video ? T.phone.videoFrom : T.phone.from}</Txt>
        <Txt v="hero" color={C.onNight} style={{ fontSize: 40, lineHeight: 46, textAlign: 'center' }}>{T.santaClaus}</Txt>
        <Txt color={C.onNight2}>{T.northPole}</Txt>
      </View>
      <LottieView source={require('../../assets/media/calling.json')} autoPlay={!still} loop style={{ width: 260, height: 260 }} />
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignSelf: 'stretch', maxWidth: 360, marginHorizontal: 'auto', width: '100%' }}>
        <RoundButton name="phone-off" label={T.phone.decline} color="#D23B32" onPress={leave} />
        <RoundButton name={plan.video ? 'video' : 'phone'} label={T.phone.answer} color={C.good} onPress={answer} />
      </View>
    </View>
  );
}

export function RoundButton({ name, label, color, onPress, size = 76, labelColor = C.onNight }: { name: IconName; label: string; color: string; onPress: () => void; size?: number; labelColor?: string }) {
  return (
    <Pressable accessibilityRole="button" accessibilityLabel={label} onPress={onPress} style={({ pressed }) => [{ alignItems: 'center', gap: 8 }, pressed && { opacity: 0.7 }]}>
      <View style={{ width: size, height: size, borderRadius: size / 2, backgroundColor: color, alignItems: 'center', justifyContent: 'center' }}><Icon name={name} size={size * 0.4} color="#FFFFFF" /></View>
      <Txt v="small" color={labelColor}>{label}</Txt>
    </Pressable>
  );
}

const s = StyleSheet.create({ page: { flex: 1, backgroundColor: C.night, alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: 48 } });
