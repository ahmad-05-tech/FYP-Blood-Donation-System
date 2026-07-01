"use client";

import { motion } from "framer-motion";

interface Message {
  id: number;
  senderId: number;
  text: string;
  time: string;
  isMe: boolean;
}

interface MessageThreadProps {
  messages: Message[];
  selectedContactName: string;
}

export default function MessageThread({ messages }: MessageThreadProps) {
  return (
    <div className="flex-1 p-6 space-y-6">
      {messages.map((msg) => (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          key={msg.id}
          className={`flex ${msg.isMe ? "justify-end" : "justify-start"}`}
        >
          <div className={`flex flex-col max-w-[80%] ${msg.isMe ? "items-end" : "items-start"}`}>
            <div className={`px-4 py-3 rounded-2xl text-sm leading-relaxed shadow-sm ${
              msg.isMe 
                ? "bg-[#1D3557] text-white rounded-tr-none" 
                : "bg-white border border-gray-100 text-[#1D3557] rounded-tl-none"
            }`}>
              {msg.text}
            </div>
            <div className="mt-1.5 flex items-center gap-2 px-1">
              <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{msg.time}</span>
              {msg.isMe && (
                <div className="w-1 h-1 bg-green-500 rounded-full"></div>
              )}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
