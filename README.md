# Sleigh Post

Christmas app for Android and iOS, built with Expo (React Native).

    npm install
    npm run android    # needs a phone or emulator; the app uses native code, so Expo Go will not run it
    npm run check      # logic checks and types
    npm run lint

| Where | What |
|---|---|
| `src/app` | Screens, one file each |
| `src/components/artwork.tsx` | Draws cards on screen and into the saved file |
| `src/data` | All words: calls, chat, letters, stories, quiz, wishes. `art.ts`, `land.ts` and `components/icons.ts` are generated |
| `src/lib/say.ts` | Santa's voice (pitch and speed) |
| `tools/build-assets.py` | Rebuilds `assets/art` from the source pictures |

## Building an APK on Windows

    npx expo prebuild --platform android
    cd android
    gradlew assembleRelease -PreactNativeArchitectures=arm64-v8a,x86_64

It needs the SDK package `cmake;3.31.6` (set in `app.json`). The older CMake fails on file paths longer than 260 characters.
Set `ANDROID_HOME` first. The APK lands in `android/app/build/outputs/apk/release`.

## Before publishing

- The pictures and the jingle come from the two source apps and belong to their makers. Get the rights, or replace them and re-run `tools/build-assets.py`.
- Create your own upload key. A locally built release APK is signed with the debug key.
