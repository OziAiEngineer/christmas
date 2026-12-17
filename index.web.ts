// Browser preview only: Skia has to load its WebAssembly before any screen imports it.
import '@expo/metro-runtime';
import { LoadSkiaWeb } from '@shopify/react-native-skia/lib/module/web';

LoadSkiaWeb({ locateFile: (file: string) => `/${file}` }).then(() => require('expo-router/entry'));
