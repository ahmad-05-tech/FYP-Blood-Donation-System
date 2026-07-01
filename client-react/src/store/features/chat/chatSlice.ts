import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { SocketMessage } from './chat.types';

interface TypingUser {
  userId: string;
  conversationId: string;
  timestamp: number;
}

interface ChatState {
  activeConversationId: string | null;
  typingUsers: TypingUser[];
  isLoadingMessages: boolean;
  messageError: string | null;
  socketConnected: boolean;
}

const initialState: ChatState = {
  activeConversationId: null,
  typingUsers: [],
  isLoadingMessages: false,
  messageError: null,
  socketConnected: false,
};

const chatSlice = createSlice({
  name: 'chat',
  initialState,
  reducers: {
    setActiveConversation: (state, action: PayloadAction<string | null>) => {
      state.activeConversationId = action.payload;
    },
    addTypingUser: (state, action: PayloadAction<TypingUser>) => {
      // Remove if already exists
      state.typingUsers = state.typingUsers.filter(
        (u) => !(u.userId === action.payload.userId && u.conversationId === action.payload.conversationId),
      );
      state.typingUsers.push(action.payload);
    },
    removeTypingUser: (state, action: PayloadAction<{ userId: string; conversationId: string }>) => {
      state.typingUsers = state.typingUsers.filter(
        (u) => !(u.userId === action.payload.userId && u.conversationId === action.payload.conversationId),
      );
    },
    clearTypingUsers: (state, action: PayloadAction<string>) => {
      state.typingUsers = state.typingUsers.filter((u) => u.conversationId !== action.payload);
    },
    setSocketConnected: (state, action: PayloadAction<boolean>) => {
      state.socketConnected = action.payload;
    },
    setLoadingMessages: (state, action: PayloadAction<boolean>) => {
      state.isLoadingMessages = action.payload;
    },
    setMessageError: (state, action: PayloadAction<string | null>) => {
      state.messageError = action.payload;
    },
  },
});

export const {
  setActiveConversation,
  addTypingUser,
  removeTypingUser,
  clearTypingUsers,
  setSocketConnected,
  setLoadingMessages,
  setMessageError,
} = chatSlice.actions;

export default chatSlice.reducer;
