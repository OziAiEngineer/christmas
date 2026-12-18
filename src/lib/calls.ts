import * as Notifications from 'expo-notifications';
import { AndroidImportance } from 'expo-notifications';
import { Platform } from 'react-native';
import { T } from './lang';
import { getState, setState, type CallPlan } from './store';

const CHANNEL = 'santa-calls';

/**
 * Plans a call. While the app is open a timer rings on the dot. If it is closed, a notification rings instead.
 * ponytail: no exact-alarm permission, so a sleeping phone may ring a few minutes late. Asking for
 * SCHEDULE_EXACT_ALARM and passing delivery: 'alarmClock' would fix that, at the cost of a Settings trip.
 */
export async function planCall(plan: Omit<CallPlan, 'notificationId'>): Promise<{ notified: boolean }> {
  await cancelCall();
  let notificationId: string | undefined;
  const later = plan.at - Date.now() > 5000;
  if (later && Platform.OS !== 'web') {
    if (Platform.OS === 'android') {
      await Notifications.setNotificationChannelAsync(CHANNEL, {
        name: T.call.channel, importance: AndroidImportance.MAX, sound: 'jingle_bells.mp3', vibrationPattern: [0, 600, 400, 600],
      });
    }
    if ((await Notifications.requestPermissionsAsync()).granted) {
      notificationId = await Notifications.scheduleNotificationAsync({
        content: { title: T.call.calling, body: T.call.tap, sound: 'jingle_bells.mp3', data: { call: true } },
        trigger: { type: Notifications.SchedulableTriggerInputTypes.DATE, date: plan.at, channelId: CHANNEL },
      });
    }
  }
  setState({ call: { ...plan, notificationId } });
  return { notified: !!notificationId };
}

export async function cancelCall() {
  const id = getState().call?.notificationId;
  setState({ call: null });
  if (!id || Platform.OS === 'web') return;
  await Notifications.cancelScheduledNotificationAsync(id).catch(() => {});
  await Notifications.dismissNotificationAsync(id).catch(() => {});
}
