--- server/routes/ai.js.orig
+++ server/routes/ai.js
@@ -195,6 +195,7 @@
   const model    = cfg.ai_model    || AI_DEFAULT_MODELS[provider] || '';
   const apiKey   = cfg.ai_api_key;
   const baseUrl  = cfg.ai_base_url;
+  const chatCompletionsUrl = process.env.AI_CHAT_COMPLETIONS_URL?.trim();
   const toolsArr = Array.isArray(tools) ? tools : [];
 
   // API key is required for cloud providers. `oai-compat` local endpoints
@@ -204,7 +205,7 @@
     return res.status(503).json({ error: 'AI not configured on server. Set AI_API_KEY in environment.' });
   }
   if (provider === 'oai-compat') {
-    if (!baseUrl) return res.status(503).json({ error: 'AI_PROVIDER=oai-compat requires AI_BASE_URL in environment.' });
+    if (!baseUrl && !chatCompletionsUrl) return res.status(503).json({ error: 'AI_PROVIDER=oai-compat requires AI_BASE_URL or AI_CHAT_COMPLETIONS_URL in environment.' });
     if (!model)   return res.status(503).json({ error: 'AI_PROVIDER=oai-compat requires AI_MODEL in environment.' });
   }
 
@@ -213,7 +214,7 @@
     case 'claude':     result = await _callClaude(apiKey, model, messages, systemPrompt, toolsArr); break;
     case 'openai':     result = await _callOpenAI(apiKey, renamedModel(model), messages, systemPrompt, toolsArr, 'https://api.openai.com'); break;
     case 'gemini':     result = await _callGemini(apiKey, model, messages, systemPrompt, toolsArr); break;
-    case 'oai-compat': result = await _callOpenAI(apiKey || 'no-key', model, messages, systemPrompt, toolsArr, baseUrl.replace(/\/+$/, '')); break;
+    case 'oai-compat': result = await _callOpenAI(apiKey || 'no-key', model, messages, systemPrompt, toolsArr, baseUrl || '', chatCompletionsUrl); break;
     default: return res.status(400).json({ error: `Unknown provider: ${provider}` });
   }
   res.json(result);
@@ -287,4 +288,4 @@
-async function _callOpenAI(apiKey, model, messages, systemPrompt, tools, baseUrl = 'https://api.openai.com') {
+async function _callOpenAI(apiKey, model, messages, systemPrompt, tools, baseUrl, chatCompletionsUrl) {
   const openaiTools = (tools || []).map(t => ({
     type: 'function',
     function: { name: t.name, description: t.description, parameters: t.parameters },
@@ -297,11 +298,12 @@
       baseUrl,
       model,
       hasTools: openaiTools.length > 0,
     }),
   };
   if (openaiTools.length) body.tools = openaiTools;
 
-  const res = await fetch(`${baseUrl}/v1/chat/completions`, {
+  const endpoint = chatCompletionsUrl || `${baseUrl.replace(/\/+$/, '')}/v1/chat/completions`;
+  const res = await fetch(endpoint, {
     method: 'POST',
     headers: {
       'Content-Type': 'application/json',
