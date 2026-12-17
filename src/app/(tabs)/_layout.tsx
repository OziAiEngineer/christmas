import { Tabs } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Icon, Txt, type IconName } from '../../components/ui';
import { C, F } from '../../theme';

// The open tab is filled in, so it does not rely on colour alone.
const TABS: { name: string; title: string; icon: IconName; on: IconName }[] = [
  { name: 'index', title: 'Post office', icon: 'mail', on: 'mail-filled' },
  { name: 'make', title: 'Make', icon: 'palette', on: 'palette-filled' },
  { name: 'santa', title: 'Santa', icon: 'santa-hat', on: 'santa-hat-solid' },
  { name: 'play', title: 'Play', icon: 'device-gamepad-2', on: 'device-gamepad-2-filled' },
  { name: 'saved', title: 'Saved', icon: 'bookmark', on: 'bookmark-filled' },
];

export default function TabLayout() {
  const { bottom } = useSafeAreaInsets();
  return (
    <Tabs screenOptions={{
      headerShown: false, tabBarActiveTintColor: C.red, tabBarInactiveTintColor: C.muted,
      tabBarStyle: { backgroundColor: C.card, borderTopColor: C.line, height: 64 + bottom, paddingTop: 6, paddingBottom: bottom + 6 },
    }}>
      {TABS.map((t) => (
        <Tabs.Screen key={t.name} name={t.name} options={{ title: t.title, tabBarLabel: ({ color }) => <Txt maxFontSizeMultiplier={1.2} numberOfLines={1} color={String(color)} style={{ fontFamily: F.medium, fontSize: 12, lineHeight: 16 }}>{t.title}</Txt>, tabBarIcon: ({ color, focused }) => <Icon name={focused ? t.on : t.icon} size={24} color={String(color)} /> }} />
      ))}
    </Tabs>
  );
}
