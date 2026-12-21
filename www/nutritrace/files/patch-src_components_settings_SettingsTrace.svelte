--- src/components/settings/SettingsTrace.svelte.orig
+++ src/components/settings/SettingsTrace.svelte
@@ -66,6 +66,8 @@
   // toggle stuck OFF because aiEnabled in user_settings was never flipped.
   // Issue #36.
   $: _displayedAiEnabled = envLocks.ai ? !!envLocks.ai_enabled : aiEnabledVal;
+  $: smartLogLocked = envLocks.ai_smart_log_enabled != null;
+  $: displayedQuickLogEnabled = envLocks.ai_smart_log_enabled ?? quickLogEnabledVal;
   // "Effectively connected" — green banner when the user has all the
   // required pieces in place, even if they haven't gone through Save
   // (covers users upgrading from a release before the verified flag
@@ -368,10 +370,13 @@
         <div>
           <span class="setting-label">{$_('settings_trace.labels.smart_log')}</span>
           <div class="setting-desc">{$_('settings_trace.labels.smart_log_desc')}</div>
+          {#if smartLogLocked}
+            <div class="setting-desc">{$_('settings_trace.env_lock_banner')}</div>
+          {/if}
         </div>
-        <Toggle checked={quickLogEnabledVal} on:change={e => quickLogEnabledVal = e.detail} />
+        <Toggle checked={displayedQuickLogEnabled} disabled={smartLogLocked} on:change={e => quickLogEnabledVal = e.detail} />
       </div>
-      {#if quickLogEnabledVal}
+      {#if displayedQuickLogEnabled}
         <div class="setting-divider"></div>
         <div class="setting-row">
           <div>
