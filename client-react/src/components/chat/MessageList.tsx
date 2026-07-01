import React from 'react';
import { format, isToday, isYesterday } from 'date-fns';
import { FaCheck, FaCheckDouble } from 'react-icons/fa6';
import type { ChatMessage } from '@/store/features/chat/chat.types';

interface MessageListProps {
  messages: ChatMessage[];
  currentUserId: string;
  typingUsers: string[];
  isLoading?: boolean;
}

const getTimeLabel = (date: Date): string => {
  if (isToday(date)) return 'Today';
  if (isYesterday(date)) return 'Yesterday';
  return format(date, 'MMM d, yyyy');
};

export const MessageList: React.FC<MessageListProps> = ({
  messages,
  currentUserId,
  typingUsers,
  isLoading = false,
}) => {
  return (
    <div className="flex flex-col gap-2 md:gap-3 px-3 py-4 sm:px-4 md:px-6 md:py-6 bg-white w-full">
      {isLoading && (
        <div className="text-center text-gray-500 py-8">Loading messages...</div>
      )}

      {messages.length === 0 && !isLoading && (
        <div className="flex items-center justify-center text-gray-400 py-24">
          <div className="text-center">
            <div className="text-4xl mb-2">💬</div>
            <div>No messages yet</div>
            <div className="text-sm">Start the conversation!</div>
          </div>
        </div>
      )}

      {messages.map((msg, idx) => {
        const isOwnMessage = typeof msg.senderId === 'string' 
          ? msg.senderId === currentUserId 
          : msg.senderId._id === currentUserId;
        
        const senderName = typeof msg.senderId === 'string' 
          ? 'Unknown' 
          : msg.senderId.name;

        const senderInitial = senderName.charAt(0).toUpperCase();
        const showDateSeparator = idx === 0 || 
          format(new Date(messages[idx - 1].createdAt), 'yyyy-MM-dd') !== 
          format(new Date(msg.createdAt), 'yyyy-MM-dd');

        return (
          <React.Fragment key={msg._id}>
            {showDateSeparator && (
              <div className="flex justify-center my-3">
                <span className="bg-gray-200 text-gray-600 text-xs px-3 py-1 rounded-full">
                  {getTimeLabel(new Date(msg.createdAt))}
                </span>
              </div>
            )}
            
            <div className={`flex ${isOwnMessage ? 'justify-end' : 'justify-start'} items-end gap-2 `}>
              {!isOwnMessage && (
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 text-white text-sm font-bold flex items-center justify-center flex-shrink-0">
                  {senderInitial}
                </div>
              )}
              
              <div className="max-w-xs sm:max-w-sm md:max-w-md animate-in fade-in duration-300">
                <div className={`rounded-2xl px-3 py-2 text-sm ${
                  isOwnMessage 
                    ? 'bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-br-sm'
                    : 'bg-gray-100 text-gray-900 rounded-bl-sm border border-gray-200'
                }`}>
                  {!isOwnMessage && (
                    <div className="text-xs font-bold text-blue-600 mb-1">{senderName}</div>
                  )}
                  <div className="break-words whitespace-pre-wrap">
                    {msg.isDeleted ? (
                      <span className="italic text-gray-500">This message was deleted</span>
                    ) : (
                      msg.content
                    )}
                  </div>
                </div>
                
                <div className={`flex items-center gap-1 mt-1 text-xs ${
                  isOwnMessage ? 'justify-end text-gray-500' : 'justify-start text-gray-500'
                }`}>
                  {isOwnMessage && (
                    <span className="text-blue-500">
                      {msg.readBy && msg.readBy.length > 0 ? (
                        <FaCheckDouble size={12} />
                      ) : (
                        <FaCheck size={12} />
                      )}
                    </span>
                  )}
                  <span className="text-xs">{format(new Date(msg.createdAt), 'HH:mm')}</span>
                </div>
              </div>
            </div>
          </React.Fragment>
        );
      })}

      {typingUsers.length > 0 && (
        <div className="flex justify-start items-end gap-2">
          <div className="w-8 h-8 rounded-full bg-gray-300 text-gray-600 text-sm font-bold flex items-center justify-center">
            •
          </div>
          <div className="bg-gray-100 rounded-2xl rounded-bl-sm px-3 py-2 border border-gray-200">
            <div className="flex gap-1">
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
              <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
