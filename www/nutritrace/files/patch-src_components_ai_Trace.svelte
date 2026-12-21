--- src/components/ai/Trace.svelte.orig
+++ src/components/ai/Trace.svelte
@@ -18,7 +18,7 @@
   import NutritionFactsBox from '../ui/NutritionFactsBox.svelte';
   import { readBodyStat, LENGTH_KEYS } from '../../lib/body-stats-unit.js';
   import { callAI, callAIProxy, TOOLS, setToolHandler } from '../../lib/aiChat.js';
-  import { aiEnabled, aiEffectivelyEnabled, envLocks, aiKeyVerified, aiAssistantName, aiApiKey, aiProvider, aiModel, aiBaseUrl, goals, mealNames, energyUnit, dateFormat, timeFormat, tempUnit, quickLogEnabled, aiGoalInsights, healthConnectEnabled, smartLogVoiceLang } from '../../stores/settings.js';
+  import { aiEnabled, aiEffectivelyEnabled, envLocks, aiKeyVerified, aiAssistantName, aiApiKey, aiProvider, aiModel, aiBaseUrl, goals, mealNames, energyUnit, dateFormat, timeFormat, tempUnit, quickLogEffectivelyEnabled, aiGoalInsights, healthConnectEnabled, smartLogVoiceLang } from '../../stores/settings.js';
 
   // Resolve the configured voice-input language. Shared with SmartLogModal:
   // 'auto' (default) means use device locale; explicit BCP-47 tags override.
@@ -1083,7 +1083,7 @@
   let _commitNextTranscript = false;
 
   async function _startRecording() {
-    if (!$quickLogEnabled) return;
+    if (!$quickLogEffectivelyEnabled) return;
     recordingMode = true;
     cancelPreview = false;
     recordingStartedAt = Date.now();
@@ -1245,7 +1245,7 @@
 
     // Start hold-to-record timer in parallel with drag detection.
     // Only if Smart Log is enabled — otherwise the FAB is tap-only + drag.
-    if ($quickLogEnabled && $aiEffectivelyEnabled) {
+    if ($quickLogEffectivelyEnabled && $aiEffectivelyEnabled) {
       holdTimer = setTimeout(() => {
         // Threshold passed without significant movement → enter recording mode
         if (!hasDragged) {
@@ -2049,7 +2049,7 @@ Diary logging streak: ${ctx.streakText || '(unknown)'}`
     role="button"
     tabindex="0"
     aria-label={recordingMode ? (cancelPreview ? $_('trace.fab.release_to_cancel') : $_('trace.fab.recording_release')) : $_('trace.fab.open_with_voice_hint')}
-    title={$quickLogEnabled ? $_('trace.fab.tap_chat_hold_voice') : $_('trace.fab.open_short')}
+    title={$quickLogEffectivelyEnabled ? $_('trace.fab.tap_chat_hold_voice') : $_('trace.fab.open_short')}
   >
     {#if loading}
       <div class="fab-spinner"></div>
