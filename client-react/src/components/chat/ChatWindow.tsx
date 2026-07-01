import React, { useEffect, useRef, useMemo } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { useSocketIo } from '@/lib/useSocketIo';
import { useGetConversationQuery, chatApi } from '@/store/features/chat/chatApi';
import { MessageList } from './MessageList';
import { MessageInput } from './MessageInput';
import { FaBars, FaArrowLeft } from 'react-icons/fa6';
import {
  setActiveConversation,
  addTypingUser,
  removeTypingUser,
  setSocketConnected,
} from '@/store/features/chat/chatSlice';
import type { RootState } from '@/store/store';
import type { SocketMessage } from '@/store/features/chat/chat.types';

interface ChatWindowProps {
  conversationId: string;
  currentUserId: string;
  conversationName?: string;
  onBack?: () => void;
}

export const ChatWindow: React.FC<ChatWindowProps> = ({
  conversationId,
  currentUserId,
  conversationName = 'Chat',
  onBack,
}) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const typingUsersRef = useRef<Set<string>>(new Set());
  const typingTimeoutRef = useRef<Record<string, ReturnType<typeof setTimeout>>>({});

  // Redux state
  const typingUsers = useSelector((state: RootState) =>
    state.chat.typingUsers.filter((u) => u.conversationId === conversationId),
  );

  // RTK Query
  const { data: conversationData, isLoading: isLoadingConv } =
    useGetConversationQuery(
      { conversationId, limit: 50, skip: 0 },
      { skip: !conversationId },
    );

  // Socket.io with proper message caching
  const { joinRoom, leaveRoom, sendMessage: emitSendMessage, markAsRead, emitTyping, emitStopTyping, isConnected } =
    useSocketIo({
      onMessageReceived: (message: SocketMessage) => {
        // Invalidate both the conversation list and the specific conversation
        // This ensures new conversations appear in the list and messages are fresh
        dispatch(
          chatApi.util.invalidateTags([
            { type: 'Chat', id: 'LIST' }, // Refresh conversation list
            { type: 'Chat', id: message.conversationId }, // Refresh specific conversation
          ]),
        );

        // If the user is currently viewing this conversation and the message is not theirs,
        // mark it as read immediately (WhatsApp-like behavior).
        if (
          message.conversationId === conversationId &&
          message.senderId &&
          message.senderId !== currentUserId
        ) {
          markAsRead(conversationId);
        }
      },
      onUserTyping: (data) => {
        if (data.conversationId === conversationId && data.userId !== currentUserId) {
          const userId = data.userId;
          typingUsersRef.current.add(userId);

          dispatch(
            addTypingUser({
              userId,
              conversationId,
              timestamp: Date.now(),
            }),
          );

          if (typingTimeoutRef.current[userId]) {
            clearTimeout(typingTimeoutRef.current[userId]);
          }

          typingTimeoutRef.current[userId] = setTimeout(() => {
            typingUsersRef.current.delete(userId);
            dispatch(
              removeTypingUser({
                userId,
                conversationId,
              }),
            );
          }, 3000);
        }
      },
      onUserStoppedTyping: (data) => {
        if (data.conversationId === conversationId) {
          typingUsersRef.current.delete(data.userId);

          if (typingTimeoutRef.current[data.userId]) {
            clearTimeout(typingTimeoutRef.current[data.userId]);
            delete typingTimeoutRef.current[data.userId];
          }

          dispatch(
            removeTypingUser({
              userId: data.userId,
              conversationId,
            }),
          );
        }
      },
      onConnected: () => {
        dispatch(setSocketConnected(true));
        // Always join room when connected
        if (conversationId) {
          joinRoom(conversationId);
          markAsRead(conversationId);

          // Refresh list to clear any badges right away
          dispatch(
            chatApi.util.invalidateTags([
              { type: 'Chat', id: 'LIST' },
              { type: 'Chat', id: conversationId },
            ]),
          );
        }
      },
      onDisconnected: () => {
        dispatch(setSocketConnected(false));
      },
      onMessagesRead: (data) => {
        if (data.conversationId) {
          dispatch(
            chatApi.util.invalidateTags([
              { type: 'Chat', id: 'LIST' },
              { type: 'Chat', id: data.conversationId },
            ]),
          );
        }
      },
    });

  // Join room on mount/conversationId change - ensure immediate join
  useEffect(() => {
    if (!conversationId) return;
    dispatch(setActiveConversation(conversationId));
    
    // Try to join immediately if socket is already connected
    if (isConnected) {
      joinRoom(conversationId);
      markAsRead(conversationId);

      dispatch(
        chatApi.util.invalidateTags([
          { type: 'Chat', id: 'LIST' },
          { type: 'Chat', id: conversationId },
        ]),
      );
    }
    
    return () => {
      dispatch(setActiveConversation(null));
      leaveRoom(conversationId);
    };
  }, [conversationId, dispatch, joinRoom, leaveRoom, isConnected, markAsRead]);

  // Auto-join room if socket becomes connected after conversation is already selected
  useEffect(() => {
    if (isConnected && conversationId) {
      joinRoom(conversationId);
      markAsRead(conversationId);
    }
  }, [isConnected, conversationId, joinRoom, markAsRead]);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [conversationData?.messages]);

  // Compute a friendly display name: show the other participant's name when available
  const displayName = useMemo(() => {
    const participants = conversationData?.conversation?.participants as any[] | undefined;
    if (participants && participants.length > 0) {
      const other = participants.find((p) => (typeof p === 'string' ? p !== currentUserId : p._id !== currentUserId));
      if (other) {
        return typeof other === 'string' ? other : other.name || conversationName;
      }
    }
    return conversationName;
  }, [conversationData, conversationName, currentUserId]);

  // Handle send message
  const handleSendMessage = async (content: string) => {
    try {
      if (!isConnected) {
        return;
      }

      emitSendMessage(conversationId, content);
    } catch (error) {
      console.error('❌ Failed to send message:', error);
    }
  };

  const typingUserIds = typingUsers.map((u) => u.userId);

  const handleToggleList = () => {
    // Toggle conversation list on mobile
    if (onBack) {
      onBack();
    }
  };

  const handleBackClick = () => {
    // Try to go back in browser history first
    if (window.history.length > 2) {
      navigate(-1);
    } else {
      // Fallback to donor page if no history
      navigate('/donor');
    }
  };

  return (
    <div className="flex flex-col h-screen w-full bg-white overflow-hidden">
      {/* Fixed Header */}
      <div className="flex-shrink-0 bg-gray-50 border-b border-gray-200 px-2 md:px-6 py-2 md:py-3 flex justify-between items-center">
        <div className="flex items-center gap-1 flex-1">
          {/* Hamburger Menu - Mobile Version (show conversation list) */}
          <button
            onClick={handleToggleList}
            className="md:hidden p-2 hover:bg-gray-200 rounded-lg transition-colors flex-shrink-0"
            aria-label="Toggle conversation list"
            title="View conversations"
          >
            <FaBars size={18} className="text-gray-700" />
          </button>
          
          {/* Back Button - Desktop Version (go back to previous page) */}
          <button
            onClick={handleBackClick}
            className="hidden md:flex items-center gap-1 p-2 -ml-2 hover:bg-gray-200 rounded-lg transition-colors flex-shrink-0"
            aria-label="Back to previous page"
            title="Go back to previous page"
          >
            <FaArrowLeft size={16} className="text-gray-600" />
            <span className="text-sm text-gray-600">Back</span>
          </button>
          
          <h3 className="text-base md:text-lg font-bold text-gray-900 truncate">{displayName}</h3>
        </div>
        <div className="flex gap-3 md:gap-4">
          {/* Add action buttons here */}
        </div>
      </div>

      {/* Scrollable Messages */}
      <div className="flex-1 overflow-y-auto bg-white">
        <MessageList
          messages={conversationData?.messages ?? []}
          currentUserId={currentUserId}
          typingUsers={typingUserIds}
          isLoading={isLoadingConv}
        />
        <div ref={messagesEndRef} />
      </div>

      {/* Fixed Input at Bottom */}
      <div className="flex-shrink-0">
        <MessageInput
          onSend={handleSendMessage}
          onTyping={() => emitTyping(conversationId)}
          onStopTyping={() => emitStopTyping(conversationId)}
          disabled={isLoadingConv || !isConnected}
          isLoading={false}
        />
      </div>
    </div>
  );
};
