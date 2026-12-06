--- server/node_modules/better-sqlite3/binding.gyp.orig
+++ server/node_modules/better-sqlite3/binding.gyp
@@ -3,11 +3,13 @@
 # ===
 
 {
   'includes': ['deps/common.gypi'],
+  'variables': { 'sqlite_prefix%': '/usr/local' },
   'targets': [
     {
       'target_name': 'better_sqlite3',
-      'dependencies': ['deps/sqlite3.gyp:sqlite3'],
+      'include_dirs': ['<(sqlite_prefix)/include'],
+      'libraries': ['-L<(sqlite_prefix)/lib', '-lsqlite3'],
       'sources': ['src/better_sqlite3.cpp'],
       'cflags_cc': ['-std=c++17'],
       'xcode_settings': {
@@ -29,10 +31,5 @@
         }],
       ],
     },
-    {
-      'target_name': 'test_extension',
-      'dependencies': ['deps/sqlite3.gyp:sqlite3'],
-      'conditions': [['sqlite3 == ""', { 'sources': ['deps/test_extension.c'] }]],
-    },
   ],
 }
