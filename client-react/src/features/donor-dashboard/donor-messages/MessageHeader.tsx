"use client";

import { Trash2 } from "lucide-react";

interface Contact {
  id: number;
  name: string;
  avatar: string;
  online: boolean;
}

interface MessageHeaderProps {
  selectedContact: Contact;
  onClearChat: () => void;
}

export default function MessageHeader({ selectedContact, onClearChat }: MessageHeaderProps) {
  return (
    <div className="px-6 py-2 border-b border-gray-100 flex justify-between items-center bg-white/80 backdrop-blur-md sticky top-0 z-10">
      <div className="flex items-center gap-3">
        <div className="relative">
          <img
            src={selectedContact.avatar}
            alt={selectedContact.name}
            className="w-8 h-8 rounded-lg object-cover ring-2 ring-gray-50 shadow-sm"
          />
          {selectedContact.online && (
            <div className="absolute -bottom-0.5 -right-0.5 w-2 h-2 bg-green-500 border-2 border-white rounded-full shadow-sm"></div>
          )}
        </div>
        <div>
          <h3 className="font-bold text-[#1D3557] text-sm tracking-tight leading-none">{selectedContact.name}</h3>
          <p className="text-[8px] text-gray-400 font-black uppercase tracking-widest mt-0.5">
            {selectedContact.online ? "Online" : "Offline"}
          </p>
        </div>
      </div>
      
      <div className="flex items-center gap-1">
        <button 
          onClick={onClearChat}
          title="Clear Chat"
          className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all flex items-center gap-2 group"
        >
          <span className="text-[9px] font-bold opacity-0 group-hover:opacity-100 transition-opacity">Clear Chat</span>
          <Trash2 size={14} />
        </button>
      </div>
    </div>
  );
}
