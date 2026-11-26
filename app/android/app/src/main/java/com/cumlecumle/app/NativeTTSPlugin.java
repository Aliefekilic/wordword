package com.cumlecumle.app;

import android.speech.tts.TextToSpeech;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

import java.util.Locale;

/** Android'in yerleşik TextToSpeech motorunu JS'e açar (çevrimdışı çalışır). */
@CapacitorPlugin(name = "NativeTTS")
public class NativeTTSPlugin extends Plugin {

    private TextToSpeech tts;
    private boolean ready = false;
    private String pendingText, pendingTag;
    private float pendingRate = 1f;

    @Override
    public void load() {
        tts = new TextToSpeech(getContext().getApplicationContext(), status -> {
            ready = (status == TextToSpeech.SUCCESS);
            if (ready && pendingText != null) {
                doSpeak(pendingText, pendingTag, pendingRate);
                pendingText = null;
            }
        });
    }

    private boolean doSpeak(String text, String tag, float rate) {
        try {
            Locale loc = Locale.forLanguageTag(tag == null || tag.isEmpty() ? "en-US" : tag);
            int r = tts.setLanguage(loc);
            if (r == TextToSpeech.LANG_MISSING_DATA || r == TextToSpeech.LANG_NOT_SUPPORTED) {
                r = tts.setLanguage(new Locale(loc.getLanguage()));
            }
            if (r == TextToSpeech.LANG_MISSING_DATA || r == TextToSpeech.LANG_NOT_SUPPORTED) return false;
            tts.setSpeechRate(Math.max(0.5f, Math.min(2f, rate)));
            return tts.speak(text, TextToSpeech.QUEUE_FLUSH, null, "cc-" + System.nanoTime()) == TextToSpeech.SUCCESS;
        } catch (Exception e) {
            return false;
        }
    }

    @PluginMethod
    public void speak(PluginCall call) {
        final String text = call.getString("text", "");
        final String tag = call.getString("lang", "en-US");
        Float rate = call.getFloat("rate", 1f);
        final float r = rate == null ? 1f : rate;
        if (text == null || text.isEmpty()) { call.resolve(); return; }
        getActivity().runOnUiThread(() -> {
            if (!ready) {
                pendingText = text; pendingTag = tag; pendingRate = r;
                call.resolve(new JSObject().put("queued", true));
            } else if (doSpeak(text, tag, r)) {
                call.resolve();
            } else {
                call.reject("TTS_UNAVAILABLE");
            }
        });
    }

    @PluginMethod
    public void stop(PluginCall call) {
        getActivity().runOnUiThread(() -> {
            pendingText = null;
            if (tts != null) tts.stop();
            call.resolve();
        });
    }

    @Override
    protected void handleOnDestroy() {
        if (tts != null) { tts.stop(); tts.shutdown(); }
    }
}
