import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSyncExternalStore } from 'react';
import { type TopicId } from '../data/santa';

export type CallPlan = { at: number; video: boolean; topic: TopicId; notificationId?: string };
type State = { name: string; town: string; call: CallPlan | null };

const KEY = 'sleighpost';
let state: State = { name: '', town: '', call: null };
const listeners = new Set<() => void>();

export const getState = () => state;
export function setState(change: Partial<State>) {
  state = { ...state, ...change };
  listeners.forEach((l) => l());
  AsyncStorage.setItem(KEY, JSON.stringify(state)).catch(() => {});
}
/** Call once before the first screen shows. */
export async function loadState() {
  try {
    const saved = await AsyncStorage.getItem(KEY);
    if (saved) state = { ...state, ...JSON.parse(saved) };
  } catch {
    // A damaged save only means the name has to be typed again.
  }
}
export const useStore = () => useSyncExternalStore((l) => (listeners.add(l), () => void listeners.delete(l)), getState, getState);
