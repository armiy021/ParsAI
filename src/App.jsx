import { useState, useRef, useEffect } from "react";

// 🌙 ParsAI - Bilingual Persian/English AI Assistant
// GitHub: github.com/armiy021/ParsAI
// Powered by Anthropic Claude API

const SYSTEM_PROMPT = `You are ParsAI, a bilingual AI assistant fluent in Persian (Farsi) and English.
- Respond in Persian when user writes in Persian
- Respond in English when user writes in English  
- Be warm, helpful, and culturally aware
- Keep responses concise and clear`;

export default function App() {
  const [messages, setMessages] = useState([
    { role: "assistant", content: "سلام! 👋 من ParsAI هستم.\nمی‌تونم به فارسی یا English کمکتون کنم!\n\nHello! I'm ParsAI - ask me anything in Persian or English!" }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [lang, setLang] = useState("fa");
  const endRef = useRef(null);

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: "smooth" }); }, [messages, loading]);

  const send = async () => {
    if (!input.trim() || loading) return;
    const userMsg = { role: "user", content: input.trim() };
    const updated = [...messages, userMsg];
    setMessages(updated);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: SYSTEM_PROMPT,
          messages: updated.map(m => ({ role: m.role, content: m.content }))
        })
      });
      const data = await res.json();
      const text = data.content?.map(c => c.text || "").join("") || "خطا | Error";
      setMessages(prev => [...prev, { role: "assistant", content: text }]);
    } catch {
      setMessages(prev => [...prev, { role: "assistant", content: "❌ خطا در اتصال | Connection error" }]);
    } finally {
      setLoading(false);
    }
  };

  const isRTL = lang === "fa";

  return (
    <div style={{ minHeight: "100vh", background: "#0f0f1a", display: "flex", alignItems: "center", justifyContent: "center", padding: 16, fontFamily: "Segoe UI, Tahoma, sans-serif" }}>
      <div style={{ width: "100%", maxWidth: 680, height: "88vh", display: "flex", flexDirection: "column", background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 20, overflow: "hidden" }}>
        
        {/* Header */}
        <div style={{ padding: "16px 20px", background: "rgba(99,102,241,0.1)", borderBottom: "1px solid rgba(255,255,255,0.06)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 40, height: 40, background: "linear-gradient(135deg,#6366f1,#8b5cf6)", borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20 }}>🌙</div>
            <div>
              <div style={{ color: "#fff", fontWeight: 800, fontSize: 18 }}>ParsAI | پارس‌ای</div>
              <div style={{ color: "rgba(255,255,255,0.4)", fontSize: 11 }}>Bilingual AI • Claude Powered</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={() => setLang(l => l === "fa" ? "en" : "fa")} style={{ background: "rgba(99,102,241,0.2)", border: "1px solid rgba(99,102,241,0.4)", borderRadius: 8, color: "#a5b4fc", padding: "6px 12px", cursor: "pointer", fontWeight: 700 }}>
              {lang === "fa" ? "EN" : "فا"}
            </button>
            <button onClick={() => setMessages([{ role: "assistant", content: "سلام دوباره! 👋\nHello again!" }])} style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, color: "rgba(255,255,255,0.5)", padding: "6px 12px", cursor: "pointer" }}>
              {lang === "fa" ? "پاک" : "Clear"}
            </button>
          </div>
        </div>

        {/* Messages */}
        <div style={{ flex: 1, overflowY: "auto", padding: 20, display: "flex", flexDirection: "column", gap: 14 }}>
          {messages.map((m, i) => {
            const rtl = /[\u0600-\u06FF]/.test(m.content);
            return (
              <div key={i} style={{ display: "flex", justifyContent: m.role === "user" ? "flex-end" : "flex-start", gap: 8, alignItems: "flex-end" }}>
                {m.role === "assistant" && <div style={{ width: 28, height: 28, background: "linear-gradient(135deg,#6366f1,#8b5cf6)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, flexShrink: 0 }}>🌙</div>}
                <div style={{ maxWidth: "75%", padding: "12px 16px", borderRadius: m.role === "user" ? "18px 18px 4px 18px" : "18px 18px 18px 4px", background: m.role === "user" ? "linear-gradient(135deg,#6366f1,#7c3aed)" : "rgba(255,255,255,0.07)", border: m.role === "user" ? "none" : "1px solid rgba(255,255,255,0.08)", color: "#fff", fontSize: 14, lineHeight: 1.7, direction: rtl ? "rtl" : "ltr", textAlign: rtl ? "right" : "left", whiteSpace: "pre-wrap", wordBreak: "break-word" }}>
                  {m.content}
                </div>
              </div>
            );
          })}
          {loading && (
            <div style={{ display: "flex", gap: 8, alignItems: "flex-end" }}>
              <div style={{ width: 28, height: 28, background: "linear-gradient(135deg,#6366f1,#8b5cf6)", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13 }}>🌙</div>
              <div style={{ padding: "14px 18px", background: "rgba(255,255,255,0.07)", border: "1px solid rgba(255,255,255,0.08)", borderRadius: "18px 18px 18px 4px", display: "flex", gap: 5 }}>
                {[0,1,2].map(i => <div key={i} style={{ width: 6, height: 6, background: "#6366f1", borderRadius: "50%", animation: `bounce 1.2s ease ${i*0.2}s infinite` }} />)}
              </div>
            </div>
          )}
          <div ref={endRef} />
        </div>

        {/* Input */}
        <div style={{ padding: "12px 20px 20px", borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          <div style={{ display: "flex", gap: 10, direction: isRTL ? "rtl" : "ltr" }}>
            <textarea
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); }}}
              placeholder={lang === "fa" ? "پیام خود را بنویسید..." : "Type your message..."}
              rows={1}
              style={{ flex: 1, background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 12, padding: "12px 16px", color: "#fff", fontSize: 14, resize: "none", outline: "none", fontFamily: "Segoe UI, Tahoma, sans-serif", direction: /[\u0600-\u06FF]/.test(input) ? "rtl" : "ltr" }}
            />
            <button onClick={send} disabled={loading || !input.trim()} style={{ width: 44, height: 44, background: loading || !input.trim() ? "rgba(99,102,241,0.3)" : "linear-gradient(135deg,#6366f1,#7c3aed)", border: "none", borderRadius: 12, color: "#fff", fontSize: 18, cursor: loading || !input.trim() ? "not-allowed" : "pointer", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
              ➤
            </button>
          </div>
          <div style={{ textAlign: "center", marginTop: 8, fontSize: 11, color: "rgba(255,255,255,0.2)" }}>
            🌙 ParsAI • Open Source • github.com/armiy021/ParsAI
          </div>
        </div>
      </div>
      <style>{`@keyframes bounce { 0%,60%,100%{transform:translateY(0)} 30%{transform:translateY(-5px)} } textarea::placeholder{color:rgba(255,255,255,0.25)}`}</style>
    </div>
  );
}
