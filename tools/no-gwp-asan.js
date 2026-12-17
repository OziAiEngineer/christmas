// Android 14+ turns a memory checker (GWP-ASan) on for a small share of app launches. It walks off the end of
// Hermes's own stack and crashes the app (facebook/hermes#1873), so it is off until a Hermes release fixes that.
const { withAndroidManifest, AndroidConfig } = require('expo/config-plugins');
module.exports = (config) => withAndroidManifest(config, (c) => {
  AndroidConfig.Manifest.getMainApplicationOrThrow(c.modResults).$['android:gwpAsanMode'] = 'never';
  return c;
});
