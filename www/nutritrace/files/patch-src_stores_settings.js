--- src/stores/settings.js.orig
+++ src/stores/settings.js
@@ -1031,6 +1031,10 @@ export const ntfyToken            = createSettingStore('ntfyToken',            '
 // where AI_ENABLED=true in compose locked the toggle in its OFF state
 // because the per-user `aiEnabled` was never flipped.
 export const envLocks = writable({ smtp: false, ai: false, ai_enabled: false, off_local: false, off_local_only: false, oidc_provider_ids: [], lifttrace_connected: false });
+export const quickLogEffectivelyEnabled = derived(
+  [quickLogEnabled, envLocks],
+  ([$quickLogEnabled, $envLocks]) => $envLocks.ai_smart_log_enabled ?? $quickLogEnabled
+);
 // Derived: AI Assistant is effectively enabled when either the per-user
 // toggle is on, OR an operator set AI_ENABLED=true in env and env-locked it.
 // Use this instead of $aiEnabled wherever the FAB / chat / Smart Log
