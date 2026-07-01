"use client";

import { FormEvent, useMemo, useState } from "react";
import { Bot, SendHorizonal, User } from "lucide-react";
import { useAskChatbotMutation } from "@/store/features/chatbot/chatbotApi";

const createId = () => globalThis.crypto?.randomUUID?.() ?? `id-${Date.now()}`;

type UiMessage = {
  id: string;
  role: "user" | "assistant";
  text: string;
  meta?: string;
};

const starterQuestions = [
  "Who can donate blood?",
  "How do I request blood in this system?",
  "What blood groups are compatible with O-?",
  "How often can someone donate blood?",
];

export default function ChatbotPage() {
  const [sessionId] = useState(() => `session-${createId()}`);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<UiMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      text: "Hello, I am your Blood Donation Assistant. Ask me anything about donation, requests, eligibility, campaigns, or how to use this platform.",
      meta: "AI assistant",
    },
  ]);

  const [askChatbot, { isLoading }] = useAskChatbotMutation();

  const canSend = useMemo(() => input.trim().length > 0 && !isLoading, [input, isLoading]);

  const submitMessage = async (messageText: string) => {
    const text = messageText.trim();
    if (!text || isLoading) {
      return;
    }

    const userMessage: UiMessage = {
      id: `user-${createId()}`,
      role: "user",
      text,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");

    try {
      const response = await askChatbot({ message: text, sessionId }).unwrap();
      const assistantMessage: UiMessage = {
        id: `assistant-${createId()}`,
        role: "assistant",
        text: response.reply,
        meta: `${response.source}${response.intent ? ` | intent: ${response.intent}` : ""}`,
      };
      setMessages((prev) => [...prev, assistantMessage]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-error-${createId()}`,
          role: "assistant",
          text: "I am currently unavailable. Please try again in a moment.",
          meta: "fallback",
        },
      ]);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await submitMessage(input);
  };

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 via-white to-slate-100 py-10 px-4">
      <section className="max-w-4xl mx-auto rounded-3xl border border-slate-200 bg-white shadow-xl overflow-hidden">
        <header className="px-6 py-5 border-b border-slate-200 bg-gradient-to-r from-red-50 to-orange-50">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-red-600 text-white flex items-center justify-center">
              <Bot size={22} />
            </div>
            <div>
              <h1 className="text-xl font-black text-slate-900">AI Chatbot Assistant</h1>
              <p className="text-sm text-slate-600">Ask any query related to blood donation and platform workflow.</p>
            </div>
          </div>
        </header>

        <div className="px-6 py-4 border-b border-slate-100 flex flex-wrap gap-2">
          {starterQuestions.map((question) => (
            <button
              key={question}
              onClick={() => submitMessage(question)}
              disabled={isLoading}
              className="px-3 py-2 rounded-full text-sm border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 transition-colors disabled:opacity-60"
            >
              {question}
            </button>
          ))}
        </div>

        <div className="h-[58vh] overflow-y-auto p-6 space-y-4 bg-slate-50/60">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 shadow-sm ${
                  message.role === "user"
                    ? "bg-red-600 text-white"
                    : "bg-white border border-slate-200 text-slate-800"
                }`}
              >
                <div className="flex items-center gap-2 text-xs mb-1 opacity-80">
                  {message.role === "user" ? <User size={12} /> : <Bot size={12} />}
                  <span>{message.role === "user" ? "You" : "Assistant"}</span>
                  {message.meta ? <span>{message.meta}</span> : null}
                </div>
                <p className="text-sm leading-relaxed whitespace-pre-wrap">{message.text}</p>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="rounded-2xl px-4 py-3 bg-white border border-slate-200 text-sm text-slate-500">
                Assistant is thinking...
              </div>
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="p-4 border-t border-slate-200 bg-white">
          <div className="flex items-center gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question..."
              className="flex-1 h-12 rounded-xl border border-slate-300 px-4 outline-none focus:ring-2 focus:ring-red-200 focus:border-red-400"
            />
            <button
              type="submit"
              disabled={!canSend}
              className="h-12 px-5 rounded-xl bg-red-600 text-white font-semibold hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors inline-flex items-center gap-2"
            >
              <SendHorizonal size={16} />
              Send
            </button>
          </div>
        </form>
      </section>
    </main>
  );
}
