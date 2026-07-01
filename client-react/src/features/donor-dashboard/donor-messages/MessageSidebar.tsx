"use client";

import { Search } from "lucide-react";

interface Contact {
  id: number;
  name: string;
  avatar: string;
  lastMessage: string;
  time: string;
  unread: number;
  online: boolean;
}

interface MessageSidebarProps {
  contacts: Contact[];
  selectedContact: Contact;
  onSelectContact: (contact: Contact) => void;
  searchTerm: string;
  setSearchTerm: (term: string) => void;
}

export default function MessageSidebar({ 
  contacts, 
  selectedContact, 
  onSelectContact,
  searchTerm,
  setSearchTerm
}: MessageSidebarProps) {
  return (
    <div className="w-full md:w-80 border-r border-gray-100 flex flex-col bg-white md:sticky md:top-20 md:h-[calc(100vh-10rem)]">
      <div className="p-4 shrink-0">
        <h2 className="text-xl font-black text-[#1D3557] tracking-tight">Messages</h2>
        <div className="mt-4 relative group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-[#9F0712] transition-colors" size={14} />
          <input
            type="text"
            placeholder="Search..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-transparent focus:bg-white focus:border-gray-100 rounded-xl text-xs outline-none transition-all placeholder:text-gray-400 font-medium"
          />
        </div>
      </div>

      <div className="flex-1 px-2 space-y-1 md:overflow-y-auto scrollbar-minimal">
        {contacts.length > 0 ? (
          contacts.map((contact) => (
            <button
              key={contact.id}
              onClick={() => onSelectContact(contact)}
              className={`w-full p-4 flex items-center gap-4 rounded-2xl transition-all duration-200 group text-left ${
                selectedContact.id === contact.id 
                  ? "bg-red-50" 
                  : "hover:bg-gray-50"
              }`}
            >
              <div className="relative flex-shrink-0">
                <img
                  src={contact.avatar}
                  alt={contact.name}
                  className={`w-11 h-11 rounded-xl object-cover ring-2 transition-all ${
                    selectedContact.id === contact.id ? "ring-red-200" : "ring-transparent group-hover:ring-gray-100"
                  }`}
                />
                {contact.online && (
                  <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-baseline mb-0.5">
                  <h4 className={`text-sm truncate transition-colors ${
                    selectedContact.id === contact.id ? "text-[#9F0712] font-black" : "text-[#1D3557] font-bold"
                  }`}>
                    {contact.name}
                  </h4>
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">{contact.time}</span>
                </div>
                <p className={`text-xs truncate ${
                  contact.unread > 0 ? "text-gray-900 font-bold" : "text-gray-500 font-medium"
                }`}>
                  {contact.lastMessage}
                </p>
              </div>
              {contact.unread > 0 && (
                <div className="flex-shrink-0 w-2 h-2 bg-[#9F0712] rounded-full"></div>
              )}
            </button>
          ))
        ) : (
          <div className="p-8 text-center">
            <p className="text-sm text-gray-400 font-medium">No messages found</p>
          </div>
        )}
      </div>
    </div>
  );
}
