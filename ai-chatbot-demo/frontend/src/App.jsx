import React, { useEffect, useRef, useState } from "react";
import ChatMessage from "./components/ChatMessage.jsx";
import ThemeToggle from "./components/ThemeToggle.jsx";

/**
 * Teaching notes:
 * - We keep chat memory in `messages` (system/user/assistant).
 * - On send, we POST the full array to /api/chat (the backend forwards to Groq).
 * - This is how "context" works in LLMs: you include prior messages in every request.
 */
export default function App() {
  const [messages, setMessages] = useState([
    { role: "system", content: "You are a helpful AI assistant for MCA students." },
    { role: "assistant", content: "Hi! Ask me anything about AI, coding, or projects." },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function sendMessage(e) {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;

    const next = [...messages, { role: "user", content: text }];
    setMessages(next);
    setInput("");
    setLoading(true);

    try {
      // Teaching: In dev we rely on Vite proxy to reach backend at http://localhost:3001
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });
      const data = await res.json();
      const reply = data?.reply ?? "Sorry, I could not respond.";
      setMessages([...next, { role: "assistant", content: reply }]);
    } catch (err) {
      setMessages([
        ...next,
        { role: "assistant", content: "Error contacting AI server. Is the backend running?" },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <h1 className="text-lg font-semibold">AI Chatbot for MCA Students</h1>
          <ThemeToggle />
        </div>
      </header>

      <main className="flex-1">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <div className="h-[70vh] overflow-y-auto bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-4 shadow-sm">
            {messages
              .filter((m) => m.role !== "system")
              .map((m, i) => (
                <ChatMessage key={i} role={m.role} content={m.content} />
              ))}

            {loading && (
              <div className="flex gap-2 items-center text-sm text-gray-500 dark:text-gray-400 p-2">
                <div className="animate-pulse">Assistant is typing…</div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form onSubmit={sendMessage} className="mt-4 flex gap-2">
            <input
              className="flex-1 rounded-xl border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-800 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask something... (e.g., Explain tokens and embeddings)"
            />
            <button
              type="submit"
              disabled={loading}
              className="rounded-xl bg-blue-600 hover:bg-blue-700 text-white px-4 py-3 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              Send
            </button>
          </form>
        </div>
      </main>

      <footer className="border-t border-gray-200 dark:border-gray-800">
        <div className="max-w-4xl mx-auto px-4 py-3 text-xs text-gray-500 dark:text-gray-400">
          Built for classroom demos — Groq + Llama 3 (free). Upgrade path to OpenAI discussed in README.
        </div>
      </footer>
    </div>
  );
}
