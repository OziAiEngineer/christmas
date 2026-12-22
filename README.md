# Santa Call & Christmas Cards

Christmas app for Android and iOS, built with Expo (React Native).

    npm install
    npm run android    # needs a phone or emulator; the app uses native code, so Expo Go will not run it
    npm run check      # logic checks and types
    npm run lint

| Where | What |
|---|---|
| `src/app` | Screens, one file each |
| `src/components/artwork.tsx` | Draws cards on screen and into the saved file |
| `src/text` | Every word of the app, one file per language. `en.ts` is the original, `verify.ts` compares the others with it |
| `src/lib/lang.ts` | Picks the language at the start. `src/lib/langs.ts` lists them |
| `src/data` | Generated: `art.ts` and `land.ts` (also `components/icons.ts`) |
| `src/components/ads.tsx` | All ads and their AdMob IDs. `src/lib/ad-rules.ts` decides when a full-screen one may appear |
| `src/lib/say.ts` | Santa's voice (which one, pitch and speed) |
| `modules/local-voice` | Tells `say.ts` which voices are installed on the device |
| `tools/build-assets.py` | Rebuilds `assets/art` from the source pictures |

## Building an APK on Windows

    npx expo prebuild --platform android   # also after changing the version in app.json, or the APK keeps the old number
    cd android
    gradlew assembleRelease -PreactNativeArchitectures=armeabi-v7a,arm64-v8a

Amazon wants both of those. Add `x86_64` only for an emulator. For a build to upload, also pass your own key, or Gradle signs with the debug key:

    -Pandroid.injected.signing.store.file=... -Pandroid.injected.signing.store.password=... -Pandroid.injected.signing.key.alias=... -Pandroid.injected.signing.key.password=...

It needs the SDK package `cmake;3.31.6` (set in `app.json`). The older CMake fails on file paths longer than 260 characters.
Set `ANDROID_HOME` first. The APK lands in `android/app/build/outputs/apk/release`.

## Languages

Sixteen, all on the device. To change a word, change it in every file of `src/text`, then run `npm run check`: it reports missing lines, lost placeholders and labels that are too long.
To add a language, copy `en.ts`, translate it, add a line to `src/lib/langs.ts` and one to `LOAD` in `src/lib/lang.ts`.
Choosing another language restarts the app, because Android turns the layout round for Arabic and Urdu only then.
The brand fonts have Latin letters only, so other scripts use the device's own font. Santa speaks only if a voice for the language is installed on the device. If not, his words show as text and Google's engine is asked to download the voice. Never let `say.ts` use a voice that is not installed: Google's engine then sends the words, with the child's name, to its server.

## Ads

Every ad is Google's sample until `androidAppId` in `app.json` holds the account's own App ID (the one with `~`). The real ad units then switch on by themselves in release builds. Never tap a real ad.
One native ad sits under every screen except Settings, and is changed for a new one after a minute. A banner stands in while no native ad comes, and in Santa’s calls there is always a banner. The banner is as wide as the screen and as tall as the ad. It is not collapsible: Google does that only in its large anchored size, and never on screens 800 wide or more. In 34 test loads of that size at 392 and 600 wide, 5 folded and 20 left part of the room empty. Keep "Next" and "Continue" at the top there, because AdMob does not allow an ad beside such buttons. Full-screen ads come at most every 35 seconds, when a screen is opened or a card is saved. iOS has no App ID yet, so an iOS build would crash on opening.

## Before publishing

- The pictures and the jingle come from the two source apps and are used under licence. Keep the licence at hand, because Amazon may ask for it.
- The package ID cannot change after the first upload.
- `store/` holds the icons, the banner, the tablet screenshots and the listing text.
