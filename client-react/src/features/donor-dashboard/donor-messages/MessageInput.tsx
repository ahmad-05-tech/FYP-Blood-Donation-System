"use client";

import { Send, Paperclip } from "lucide-react";

interface MessageInputProps {
  inputMessage: string;
  setInputMessage: (message: string) => void;
  selectedContactName: string;
  onSendMessage: () => void;
}

export default function MessageInput({ 
  inputMessage,
  setInputMessage,
  onSendMessage,
}: MessageInputProps) {
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      onSendMessage();
    }
  };

  return (
    <div className="px-6 py-3 bg-white border-t border-gray-100">
      <div className="flex items-center gap-3 max-w-5xl mx-auto">
        <button className="p-1.5 text-gray-400 hover:text-[#1D3557] hover:bg-gray-50 rounded-xl transition-all shrink-0">
          <Paperclip size={16} />
        </button>
        
        <div className="flex-1 relative flex items-center">
          <textarea
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type..."
            rows={1}
            className="w-full pl-4 pr-10 py-2 bg-gray-50 border border-transparent focus:bg-white focus:border-gray-100 rounded-xl text-xs outline-none transition-all placeholder:text-gray-400 font-medium resize-none max-h-32 scrollbar-minimal"
          />
          <button 
            className="absolute right-1.5 p-1.5 bg-[#1D3557] text-white rounded-lg hover:bg-[#2a4a73] transition-all shadow-md disabled:opacity-30 disabled:shadow-none shrink-0"
            disabled={!inputMessage.trim()}
            onClick={onSendMessage}
          >
            <Send size={12} />
          </button>
        </div>
      </div>
    </div>
  );
}
