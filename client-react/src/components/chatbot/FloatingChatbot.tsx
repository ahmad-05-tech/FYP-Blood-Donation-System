"use client";

import { FormEvent, useMemo, useState } from "react";
import { Bot, MessageCircle, SendHorizonal, User, X } from "lucide-react";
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
  "How do I request blood?",
  "How often can I donate?",
];

export default function FloatingChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [sessionId] = useState(() => `floating-${createId()}`);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<UiMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      text: "Hello! I am your AI blood donation assistant. Ask anything about eligibility, requests, donation flow, and platform guidance.",
      meta: "AI assistant",
    },
  ]);

  const [askChatbot, { isLoading }] = useAskChatbotMutation();

  const canSend = useMemo(() => input.trim().length > 0 && !isLoading, [input, isLoading]);

  const ask = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isLoading) {
      return;
    }

    const userMessage: UiMessage = {
      id: `user-${createId()}`,
      role: "user",
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");

    try {
      const response = await askChatbot({ message: trimmed, sessionId }).unwrap();
      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-${createId()}`,
          role: "assistant",
          text: response.reply,
          meta: `${response.source}${response.intent ? ` | intent: ${response.intent}` : ""}`,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `assistant-error-${createId()}`,
          role: "assistant",
          text: "Assistant is temporarily unavailable. Please try again.",
          meta: "fallback",
        },
      ]);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    await ask(input);
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[90]">
      {isOpen ? (
        <div className="w-[calc(100vw-2rem)] sm:w-[380px] h-[70vh] max-h-[620px] rounded-2xl border border-slate-200 bg-white shadow-2xl flex flex-col overflow-hidden">
          <header className="px-4 py-3 border-b border-slate-200 bg-gradient-to-r from-red-50 to-orange-50 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-red-600 text-white flex items-center justify-center">
                <Bot size={16} />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900">AI Chatbot</p>
                <p className="text-[11px] text-slate-600">Ask any blood donation query</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="w-8 h-8 rounded-lg hover:bg-slate-100 text-slate-600 flex items-center justify-center"
              aria-label="Close chatbot"
            >
              <X size={16} />
            </button>
          </header>

          <div className="px-3 py-2 border-b border-slate-100 flex flex-wrap gap-2 bg-white">
            {starterQuestions.map((question) => (
              <button
                key={question}
                onClick={() => void ask(question)}
                disabled={isLoading}
                className="px-2.5 py-1.5 text-xs rounded-full border border-slate-200 bg-slate-50 hover:bg-slate-100 text-slate-700 disabled:opacity-60"
              >
                {question}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-y-auto p-3 space-y-3 bg-slate-50/70">
            {messages.map((message) => (
              <div key={message.id} className={`flex ${message.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[84%] rounded-2xl px-3 py-2.5 text-sm ${
                    message.role === "user"
                      ? "bg-red-600 text-white"
                      : "bg-white border border-slate-200 text-slate-800"
                  }`}
                >
                  <div className="text-[10px] mb-1 opacity-75 flex items-center gap-1.5">
                    {message.role === "user" ? <User size={10} /> : <Bot size={10} />}
                    <span>{message.role === "user" ? "You" : "Assistant"}</span>
                    {message.meta ? <span>{message.meta}</span> : null}
                  </div>
                  <p className="leading-relaxed whitespace-pre-wrap">{message.text}</p>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex justify-start">
                <div className="rounded-2xl px-3 py-2.5 text-sm bg-white border border-slate-200 text-slate-500">
                  Assistant is thinking...
                </div>
              </div>
            )}
          </div>

          <form onSubmit={handleSubmit} className="p-3 border-t border-slate-200 bg-white">
            <div className="flex items-center gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your question..."
                className="flex-1 h-10 rounded-lg border border-slate-300 px-3 text-sm outline-none focus:ring-2 focus:ring-red-200 focus:border-red-400"
              />
              <button
                type="submit"
                disabled={!canSend}
                className="h-10 w-10 rounded-lg bg-red-600 hover:bg-red-700 text-white flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                aria-label="Send message"
              >
                <SendHorizonal size={16} />
              </button>
            </div>
          </form>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="h-14 w-14 rounded-full bg-red-600 hover:bg-red-700 text-white shadow-xl flex items-center justify-center"
          aria-label="Open AI chatbot"
          title="Chat with AI assistant"
        >
          <MessageCircle size={24} />
        </button>
      )}
    </div>
  );
}
