"use strict";
/* Gerçek AI çağrısı: Anthropic Messages API (varsayılan) veya OpenAI Chat Completions (provider: "openai").
   Anahtar yalnızca sunucu ortamında (ANTHROPIC_API_KEY / OPENAI_API_KEY) bulunur.
   Kontrollü yeniden deneme: 429/5xx/ağ/zaman aşımında en çok 2 yeniden deneme, üstel bekleme. */
const sleep = ms => new Promise(r => setTimeout(r, ms));

function createAI({ apiKey, models, provider = "anthropic", reasoningEffort = "none", fetchImpl = fetch, baseUrl, retries = 2, backoffMs = 400, timeoutMs = 20000, sleepImpl = sleep }) {
  const openai = provider === "openai";
  baseUrl = baseUrl || (openai ? "https://api.openai.com" : "https://api.anthropic.com");
  const defaults = openai ? { default: "gpt-6-luna", quick: "gpt-6-luna" } : { default: "claude-sonnet-5-5", quick: "claude-haiku-5-5" };
  const clean = Object.fromEntries(Object.entries(models || {}).filter(([, v]) => v));
  const m = Object.assign(defaults, clean);
  return {
    configured: !!apiKey,
    async complete({ system, messages, tier = "default", maxTokens = 500 }) {
      if (!apiKey) throw Object.assign(new Error("ai_not_configured"), { code: "ai_not_configured" });
      let last;
      for (let attempt = 0; attempt <= retries; attempt++) {
        try {
          const model = m[tier] || m.default;
          const res = await fetchImpl(baseUrl + (openai ? "/v1/chat/completions" : "/v1/messages"), openai ? {
            method: "POST",
            headers: { "content-type": "application/json", "authorization": "Bearer " + apiKey },
            body: JSON.stringify(Object.assign({ model, max_completion_tokens: maxTokens, messages: [{ role: "system", content: system }].concat(messages) }, reasoningEffort ? { reasoning_effort: reasoningEffort } : {})),
            signal: AbortSignal.timeout(timeoutMs)
          } : {
            method: "POST",
            headers: { "content-type": "application/json", "x-api-key": apiKey, "anthropic-version": "2023-06-01" },
            body: JSON.stringify({ model, max_tokens: maxTokens, system, messages }),
            signal: AbortSignal.timeout(timeoutMs)
          });
          if (res.ok) {
            const j = await res.json();
            const text = (openai ? String(((j.choices || [])[0] || {}).message && j.choices[0].message.content || "") : (j.content || []).filter(b => b && b.type === "text").map(b => b.text).join("")).trim();
            if (!text) throw Object.assign(new Error("empty"), { code: "ai_unavailable", retryable: true });
            return text;
          }
          if (res.status === 401 || res.status === 403) throw Object.assign(new Error("upstream_auth"), { code: "ai_misconfigured", retryable: false });
          if (res.status === 429) { const ra = Number(res.headers.get("retry-after")); last = Object.assign(new Error("rate"), { code: "ai_busy", retryable: true, wait: ra > 0 ? Math.min(ra * 1000, 3000) : 0 }); }
          else if (res.status >= 500) last = Object.assign(new Error("upstream_" + res.status), { code: "ai_unavailable", retryable: true });
          else throw Object.assign(new Error("upstream_" + res.status), { code: "ai_unavailable", retryable: false });
        } catch (e) {
          if (e.retryable === false) throw e;
          if (e.code === "ai_unavailable" || e.code === "ai_busy") last = e;
          else last = Object.assign(new Error(e.name === "TimeoutError" || e.name === "AbortError" ? "timeout" : "network"), { code: e.name === "TimeoutError" || e.name === "AbortError" ? "ai_timeout" : "ai_unavailable", retryable: true });
        }
        if (attempt < retries) await sleepImpl(last.wait || backoffMs * Math.pow(3, attempt));
      }
      throw last;
    }
  };
}
module.exports = { createAI };
