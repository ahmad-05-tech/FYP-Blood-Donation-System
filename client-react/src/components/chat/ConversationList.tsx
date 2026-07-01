import React from 'react';
import { formatDistanceToNow } from 'date-fns';
import { FaCirclePlus } from 'react-icons/fa6';
import type { Conversation } from '@/store/features/chat/chat.types';

interface ConversationListProps {
  conversations: Conversation[];
  activeConversationId?: string;
  currentUserId?: string;
  onSelectConversation: (conversationId: string) => void;
  onCreateNew?: () => void;
  isLoading?: boolean;
}

export const ConversationList: React.FC<ConversationListProps> = ({
  conversations,
  activeConversationId,
  currentUserId,
  onSelectConversation,
  onCreateNew,
  isLoading = false,
}) => {
  const getDisplayName = (conversation: Conversation) => {
    if (conversation.type !== 'private' || !currentUserId) {
      return conversation.name;
    }

    const participants = Array.isArray(conversation.participants)
      ? conversation.participants
      : [];

    const other = participants.find((p) => {
      if (typeof p === 'string') return p !== currentUserId;
      return p?._id !== currentUserId;
    });

    if (other && typeof other !== 'string' && other.name) {
      return other.name;
    }
    return conversation.name;
  };

  if (isLoading) {
    return (
      <div className="flex flex-col h-full bg-white border-r border-gray-200">
        <div className="border-b border-gray-200 px-3 sm:px-4 py-3 sm:py-4 flex justify-between items-center">
          <h2 className="text-lg sm:text-xl font-bold text-gray-900">Messages</h2>
          {onCreateNew && (
            <button
              className="text-blue-600 hover:text-blue-700 transition-colors p-2"
              onClick={onCreateNew}
              title="Start new conversation"
            >
              <FaCirclePlus size={20} />
            </button>
          )}
        </div>
        <div className="flex-1 overflow-y-auto flex items-center justify-center">
          <div className="text-gray-500 text-sm">Loading conversations...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-white border-r border-gray-200">
      {/* Header */}
      <div className="border-b border-gray-200 px-3 sm:px-4 py-3 sm:py-4 flex justify-between items-center flex-shrink-0">
        <h2 className="text-lg sm:text-xl font-bold text-gray-900">Messages</h2>
        {onCreateNew && (
          <button
            className="text-blue-600 hover:text-blue-700 transition-colors p-2"
            onClick={onCreateNew}
            title="Start new conversation"
          >
            <FaCirclePlus size={20} />
          </button>
        )}
      </div>

      {/* Conversations List */}
      <div className="flex-1 overflow-y-auto">
        {conversations.length === 0 ? (
          <div className="text-center text-gray-500 text-sm py-6 sm:py-8 px-4">No conversations yet</div>
        ) : (
          conversations.map((conversation) => (
            (() => {
              const unreadCount = conversation.unreadCount ?? 0;
              const isUnread = unreadCount > 0;
              const isActive = activeConversationId === conversation._id;
              const displayName = getDisplayName(conversation);

              return (
            <button
              key={conversation._id}
              onClick={() => onSelectConversation(conversation._id)}
              className={`w-full text-left px-3 sm:px-4 py-3 sm:py-4 border-b border-gray-100 hover:bg-gray-50 transition-colors flex gap-2 sm:gap-3 ${
                isActive ? 'bg-gray-100' : ''
              }`}
            >
              {/* Avatar */}
              <div className="flex-shrink-0">
                {conversation.avatar ? (
                  <img
                    src={conversation.avatar}
                    alt={displayName}
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-full object-cover"
                  />
                ) : (
                  <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 text-white flex items-center justify-center font-bold text-sm">
                    {displayName.charAt(0).toUpperCase()}
                  </div>
                )}
              </div>

              {/* Content */}
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-baseline gap-2">
                  <h3
                    className={`truncate text-sm sm:text-base ${
                      isUnread ? 'font-bold text-gray-900' : 'font-semibold text-gray-900'
                    }`}
                  >
                    {displayName}
                  </h3>
                  {conversation.lastMessageAt && (
                    <span className="text-xs text-gray-500 flex-shrink-0 whitespace-nowrap">
                      {formatDistanceToNow(new Date(conversation.lastMessageAt), {
                        addSuffix: false,
                      })}
                    </span>
                  )}
                </div>

                <p className="text-xs sm:text-sm text-gray-500 truncate">
                  {typeof conversation.lastMessage === 'object'
                    ? conversation.lastMessage.content
                    : 'No messages yet'}
                </p>
              </div>

              <div className="flex flex-col items-end justify-between flex-shrink-0">
                {conversation.type === 'group' && (
                  <span className="bg-blue-600 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                    G
                  </span>
                )}

                {isUnread && (
                  <span
                    className="bg-blue-600 text-white text-xs font-bold rounded-full min-w-5 h-5 px-1 flex items-center justify-center"
                    title={`${unreadCount} unread message${unreadCount === 1 ? '' : 's'}`}
                  >
                    {unreadCount > 99 ? '99+' : unreadCount}
                  </span>
                )}
              </div>
            </button>
              );
            })()
          ))
        )}
      </div>
    </div>
  );
};
