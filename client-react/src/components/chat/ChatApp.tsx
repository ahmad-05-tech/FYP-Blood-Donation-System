import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useGetConversationsQuery } from '@/store/features/chat/chatApi';
import { chatApi } from '@/store/features/chat/chatApi';
import { useSocketIo } from '@/lib/useSocketIo';
import { ConversationList } from './ConversationList';
import { ChatWindow } from './ChatWindow';
import { FaBars } from 'react-icons/fa6';
import type { RootState } from '@/store/store';
import { setActiveConversation } from '@/store/features/chat/chatSlice';

export const ChatApp: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [selectedConversationId, setSelectedConversationId] = useState<string | null>(null);
  const [showMobileList, setShowMobileList] = useState(true);

  const handleBackToApp = () => {
    // Navigate back to previous page or donor page as fallback
    if (window.history.length > 2) {
      navigate(-1);
    } else {
      navigate('/donor');
    }
  };

  // Get current user ID
  const userId = useSelector((state: RootState) => state.auth.user?.sub);

  // Get active conversation from Redux (set from URL parameter)
  const activeConversationId = useSelector((state: RootState) => state.chat.activeConversationId);

  // Fetch conversations
  const { data: conversations = [], isLoading, error } = useGetConversationsQuery();

  // Use global socket listener to refresh conversations when any message arrives
  useSocketIo({
    onMessageReceived: (message) => {
      void message;
      // Invalidate conversation list to fetch the latest
      dispatch(
        chatApi.util.invalidateTags([
          { type: 'Chat', id: 'LIST' }
        ])
      );
    },
    onError: (error) => {
      console.error('🔴 ChatApp Socket error:', error);
    },
  });

  // Use activeConversationId from Redux if available, otherwise use local selectedConversationId
  const effectiveConversationId = activeConversationId || selectedConversationId;

  // Get selected conversation details
  const selectedConversation = conversations.find(
    (c) => c._id === effectiveConversationId,
  );

  const getDisplayName = (conversation: (typeof conversations)[number] | undefined) => {
    if (!conversation) return 'Chat';
    if (conversation.type !== 'private' || !userId) {
      return conversation.name;
    }

    const participants = Array.isArray(conversation.participants)
      ? conversation.participants
      : [];

    const other = participants.find((p) => {
      if (typeof p === 'string') return p !== userId;
      return p?._id !== userId;
    });

    if (other && typeof other !== 'string' && other.name) {
      return other.name;
    }

    return conversation.name;
  };

  if (!userId) {
    return (
      <div className="flex items-center justify-center h-full bg-white">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Loading chat...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center h-full bg-white">
        <div className="text-center">
          <p className="text-red-600 font-semibold">Failed to load chats</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen w-full bg-white overflow-hidden">
      {/* Desktop Sidebar - Hidden on mobile, visible on medium+ screens */}
      <div className="hidden md:flex w-80 flex-col border-r border-gray-200 flex-shrink-0">
        <ConversationList
          conversations={conversations}
          activeConversationId={effectiveConversationId || undefined}
          currentUserId={userId}
          onSelectConversation={(id) => {
            dispatch(setActiveConversation(id));
            setSelectedConversationId(id);
            setShowMobileList(false);
          }}
          isLoading={isLoading}
        />
      </div>

      {/* Mobile Sidebar - Overlay on mobile, hidden on larger screens */}
      {showMobileList && (
        <div className="fixed md:hidden inset-0 z-40 bg-black/50" onClick={() => setShowMobileList(false)}>
          <div
            className="absolute inset-y-0 left-0 w-80 bg-white border-r border-gray-200 shadow-lg flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <ConversationList
              conversations={conversations}
              activeConversationId={effectiveConversationId || undefined}
              currentUserId={userId}
              onSelectConversation={(id) => {
                dispatch(setActiveConversation(id));
                setSelectedConversationId(id);
                setShowMobileList(false);
              }}
              isLoading={isLoading}
            />
          </div>
        </div>
      )}

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col overflow-hidden relative">
        {effectiveConversationId && selectedConversation ? (
          <ChatWindow
            conversationId={effectiveConversationId}
            currentUserId={userId}
            conversationName={getDisplayName(selectedConversation)}
            onBack={() => setShowMobileList(true)}
          />
        ) : (
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Header - Show when no conversation selected */}
            <div className="flex-shrink-0 bg-gray-50 border-b border-gray-200 px-2 md:px-6 py-2 md:py-3 flex justify-between items-center">
              {/* Back button for mobile - clear arrow icon */}
              <button
                onClick={handleBackToApp}
                className="md:hidden p-2 hover:bg-gray-200 rounded-lg transition-colors flex-shrink-0"
                aria-label="Go back to previous page"
                title="Tap to go back"
              >
                <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              
              {/* Back button for desktop */}
              <button
                onClick={handleBackToApp}
                className="hidden md:flex items-center gap-2 p-2 -ml-2 hover:bg-gray-200 rounded-lg transition-colors flex-shrink-0 text-sm text-gray-600"
                aria-label="Go back to previous page"
                title="Go back to previous page"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                <span>Back</span>
              </button>
              
              <h1 className="text-lg md:text-xl font-bold text-gray-900 flex-1 text-center">Messages</h1>
              <button
                onClick={() => setShowMobileList(!showMobileList)}
                className="md:hidden p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
                aria-label="Toggle conversation list"
              >
                <FaBars size={20} className="text-gray-600" />
              </button>
            </div>
            {/* Empty State */}
            <div className="flex-1 flex items-center justify-center bg-gradient-to-b from-gray-50 to-white">
              <div className="text-center px-4">
                <div className="text-5xl mb-4">💬</div>
                <p className="text-gray-500 font-semibold">Select a conversation to start chatting</p>
                <p className="text-gray-400 text-sm mt-2 md:hidden">Tap the list icon to view your conversations</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
