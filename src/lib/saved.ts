import { Directory, File, Paths } from 'expo-file-system';
import * as IntentLauncher from 'expo-intent-launcher';
import { Asset, requestPermissionsAsync } from 'expo-media-library';
import * as Sharing from 'expo-sharing';
import { Platform } from 'react-native';
import { type TemplateKind } from '../data/art';

/** The folder is the database: one JPEG per creation, newest first by name. */
const folder = () => {
  const d = new Directory(Paths.document, 'saved');
  if (!d.exists) d.create({ intermediates: true, idempotent: true });
  return d;
};

export type Saved = { name: string; uri: string; tall: boolean; date: Date };
const describe = (f: File): Saved => ({ name: f.name, uri: f.uri, tall: f.name.includes('letter'), date: new Date(Number(f.name.split('-')[0])) });

export async function save(bytes: Uint8Array, kind: TemplateKind): Promise<string> {
  const file = new File(folder(), `${Date.now()}-${kind}.jpg`);
  file.create({ overwrite: true });
  await file.write(bytes);
  return file.name;
}
/** For pictures that only pass through on their way to the gallery or the wallpaper screen. */
export function toCache(bytes: Uint8Array, name: string): string {
  const file = new File(Paths.cache, name);
  file.create({ overwrite: true });
  file.writeSync(bytes);
  return file.uri;
}
// The browser preview has no file system, so it always shows an empty shelf.
export const listSaved = (): Saved[] => Platform.OS === 'web' ? [] : folder().list().filter((f): f is File => f instanceof File && f.name.endsWith('.jpg')).map(describe).sort((a, b) => b.name.localeCompare(a.name));
export const findSaved = (name: string): Saved | null => {
  const f = new File(folder(), name);
  return f.exists ? describe(f) : null;
};
export const removeSaved = (name: string) => new File(folder(), name).delete();

export const share = (uri: string) => Sharing.shareAsync(uri, { mimeType: 'image/jpeg', UTI: 'public.jpeg' });

export async function toGallery(uri: string): Promise<boolean> {
  // Android 11 and later lets an app add its own pictures without asking.
  if (Platform.OS === 'ios' || Number(Platform.Version) < 30) {
    if (!(await requestPermissionsAsync(true)).granted) return false;
  }
  await Asset.create(uri);
  return true;
}

/** Hands the picture to Android's own wallpaper screen, which does the cropping. iOS has no such screen. */
export const canSetWallpaper = Platform.OS === 'android';
export const setWallpaper = (uri: string) => {
  const open = (action: string) => IntentLauncher.startActivityAsync(action, {
    data: new File(uri).contentUri, type: 'image/jpeg', extra: { mimeType: 'image/jpeg' }, flags: 1, // FLAG_GRANT_READ_URI_PERMISSION
  });
  // Some phone makers leave the wallpaper screen out. "Set as" is the older way in.
  return open('android.service.wallpaper.CROP_AND_SET_WALLPAPER').catch(() => open('android.intent.action.ATTACH_DATA'));
};
