import { BricolageGrotesque_600SemiBold } from '@expo-google-fonts/bricolage-grotesque/600SemiBold';
import { Figtree_400Regular } from '@expo-google-fonts/figtree/400Regular';
import { Figtree_500Medium } from '@expo-google-fonts/figtree/500Medium';
import { Figtree_600SemiBold } from '@expo-google-fonts/figtree/600SemiBold';
import { useFonts } from 'expo-font';
import * as Notifications from 'expo-notifications';
import { router, SplashScreen, Stack, useRootNavigationState } from 'expo-router';
import { useEffect, useState } from 'react';
import { Platform } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { AdFrame } from '../components/ads';
import { FONT_FILES } from '../components/artwork';
import { Bars } from '../components/ui';
import { cancelCall } from '../lib/calls';
import { getState, loadState, useStore } from '../lib/store';
import { C } from '../theme';

SplashScreen.preventAutoHideAsync();

if (Platform.OS !== 'web') {
  // While the app is open the in-app timer does the ringing, so the notification stays quiet.
  Notifications.setNotificationHandler({
    handleNotification: async () => ({ shouldShowBanner: false, shouldShowList: false, shouldPlaySound: false, shouldSetBadge: false }),
  });
}

const useTapped = Platform.OS === 'web' ? () => null : Notifications.useLastNotificationResponse;

/** Rings when a planned call is due, whether the app was open or a notification was tapped. */
function useIncomingCalls(ready: boolean) {
  const { call } = useStore();
  useEffect(() => {
    if (!ready || !call) return;
    const ring = () => router.navigate('/ring');
    const wait = call.at - Date.now();
    // Missed by more than ten minutes: let it go quietly instead of ringing at breakfast.
    if (wait < -600_000) { cancelCall(); return; }
    const timer = setTimeout(ring, Math.max(0, wait));
    return () => clearTimeout(timer);
  }, [ready, call]);

  // Also covers the cold start, when tapping the notification is what opened the app.
  const tapped = useTapped();
  useEffect(() => {
    if (ready && tapped?.notification.request.content.data?.call && getState().call) router.navigate('/ring');
  }, [ready, tapped]);
}

export default function Root() {
  const [fonts, fontError] = useFonts({ BricolageGrotesque_600SemiBold, Figtree_400Regular, Figtree_500Medium, Figtree_600SemiBold, ...FONT_FILES });
  const [loaded, setLoaded] = useState(false);
  useEffect(() => void loadState().then(() => setLoaded(true)), []);
  const ready = loaded && (fonts || !!fontError);
  const navigation = useRootNavigationState();
  useEffect(() => { if (ready) SplashScreen.hideAsync(); }, [ready]);
  useIncomingCalls(ready && !!navigation?.key);
  if (!ready) return null;
  return (
    <GestureHandlerRootView style={{ flex: 1, backgroundColor: C.page }}>
      <Bars style="dark" />
      <AdFrame>
        <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: C.page } }}>
          <Stack.Screen name="language" options={{ animation: 'fade' }} />
          <Stack.Screen name="welcome" options={{ animation: 'fade' }} />
          <Stack.Screen name="ring" options={{ animation: 'fade', gestureEnabled: false }} />
          <Stack.Screen name="talk" options={{ animation: 'fade', gestureEnabled: false }} />
          <Stack.Screen name="editor" options={{ gestureEnabled: false }} />
        </Stack>
      </AdFrame>
    </GestureHandlerRootView>
  );
}
