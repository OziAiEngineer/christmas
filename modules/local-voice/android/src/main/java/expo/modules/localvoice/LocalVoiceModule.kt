package expo.modules.localvoice

import android.speech.tts.TextToSpeech
import expo.modules.kotlin.Promise
import expo.modules.kotlin.modules.Module
import expo.modules.kotlin.modules.ModuleDefinition

/** expo-speech lists voices without saying which are installed. Asked for one that is not, Google's engine sends the words to its server. */
class LocalVoiceModule : Module() {
  override fun definition() = ModuleDefinition {
    Name("LocalVoice")

    // Names of the voices that are on this device and work without a network.
    AsyncFunction("installed") { promise: Promise ->
      var engine: TextToSpeech? = null
      engine = TextToSpeech(appContext.reactContext) {
        val voices = runCatching { engine?.voices }.getOrNull().orEmpty() // an engine that failed to start lists nothing
        promise.resolve(voices.filter { v -> !v.isNetworkConnectionRequired && TextToSpeech.Engine.KEY_FEATURE_NOT_INSTALLED !in v.features.orEmpty() }.map { v -> v.name })
        engine?.shutdown()
      }
    }
  }
}
