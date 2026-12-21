--- server/routes/app-config.js.orig
+++ server/routes/app-config.js
@@ -72,10 +72,13 @@ router.get('/env-locks', requireAuth, wrap(async (req, res) => {
   // this to keep admins from editing what their compose file controls.
   const { isBackupEnvLocked } = await import('./full-backup.js').catch(() => ({}));
   const backup_locked = typeof isBackupEnvLocked === 'function' ? isBackupEnvLocked() : false;
+  // A separate override: leaving it unset preserves per-user Smart Log settings.
+  const smartLog = process.env.AI_SMART_LOG_ENABLED;
   res.json({
     smtp: isSmtpEnvLocked(),
     ai: aiLocked,
     ai_enabled,
+    ai_smart_log_enabled: smartLog === 'true' ? true : smartLog === 'false' ? false : null,
     off_local,
     off_local_only,
     oidc_provider_ids: getEnvLockedProviderIds(),
