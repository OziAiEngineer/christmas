import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSyncExternalStore } from 'react';
import type { Text } from '../text/en';
import { T } from './lang';
import { fill } from './words';

export type TopicId = keyof Text['topics'];
export type CallPlan = { at: number; video: boolean; topic: TopicId; notificationId?: string };
/** `welcomed`: the first screens have been seen. */
type State = { name: string; town: string; call: CallPlan | null; welcomed: boolean };

const KEY = 'sleighpost';
let state: State = { name: '', town: '', call: null, welcomed: false };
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
/** One of Santa's lines, with the child's name in it. */
export const named = (line: string) => fill(line, state.name, T.friend);
export const useStore = () => useSyncExternalStore((l) => (listeners.add(l), () => void listeners.delete(l)), getState, getState);
