import { baseApi } from '@/store/api/baseApi';
import {
  Conversation,
  ChatMessage,
  CreateConversationRequest,
  SendMessageRequest,
  MarkAsReadRequest,
  GetConversationResponse,
  ConversationsResponse,
} from './chat.types';

export const chatApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    // Get all conversations for current user
    getConversations: builder.query<Conversation[], void>({
      query: () => '/chat/conversations',
      providesTags: [{ type: 'Chat', id: 'LIST' }],
    }),

    // Get a specific conversation with messages
    getConversation: builder.query<
      GetConversationResponse,
      { conversationId: string; limit?: number; skip?: number }
    >({
      query: ({ conversationId, limit = 50, skip = 0 }) =>
        `/chat/conversations/${conversationId}?limit=${limit}&skip=${skip}`,
      providesTags: (result, error, { conversationId }) => [
        { type: 'Chat', id: conversationId },
      ],
    }),

    // Create a new conversation
    createConversation: builder.mutation<Conversation, CreateConversationRequest>({
      query: (body) => ({
        url: '/chat/conversations',
        method: 'POST',
        body,
      }),
      invalidatesTags: [{ type: 'Chat', id: 'LIST' }],
    }),

    // Send a message
    sendMessage: builder.mutation<ChatMessage, SendMessageRequest>({
      query: (body) => ({
        url: '/chat/messages',
        method: 'POST',
        body,
      }),
      async onQueryStarted(arg, { dispatch, queryFulfilled }) {
        try {
          const { data: newMessage } = await queryFulfilled;
          // Update the conversation's messages in cache
          dispatch(
            chatApi.util.updateQueryData(
              'getConversation',
              { conversationId: arg.conversationId },
              (draft) => {
                draft.messages.push(newMessage);
                draft.total += 1;
              },
            ),
          );
        } catch {
          // Message send failed, will be handled by error UI
        }
      },
      invalidatesTags: (result, error, arg) => [
        { type: 'Chat', id: arg.conversationId },
      ],
    }),

    // Mark messages as read
    markAsRead: builder.mutation<{ success: boolean }, MarkAsReadRequest>({
      query: (body) => ({
        url: '/chat/messages/mark-read',
        method: 'POST',
        body,
      }),
      async onQueryStarted(arg, { dispatch, queryFulfilled }) {
        try {
          await queryFulfilled;
          // Invalidate the conversation to refresh read status
          dispatch(
            chatApi.util.invalidateTags([
              { type: 'Chat', id: 'LIST' },
              { type: 'Chat', id: arg.conversationId },
            ]),
          );
        } catch {
          // Silently fail for read receipts
        }
      },
    }),

    // Get unread message count
    getUnreadCount: builder.query<{ unreadCount: number }, void>({
      query: () => '/chat/unread-count',
    }),

    // Delete a message
    deleteMessage: builder.mutation<{ success: boolean }, string>({
      query: (messageId) => ({
        url: `/chat/messages/${messageId}`,
        method: 'DELETE',
      }),
      invalidatesTags: (result, error, messageId) => [
        { type: 'Chat', id: 'LIST' },
      ],
    }),

    // Archive a conversation
    archiveConversation: builder.mutation<{ success: boolean }, string>({
      query: (conversationId) => ({
        url: `/chat/conversations/${conversationId}/archive`,
        method: 'POST',
      }),
      invalidatesTags: (result, error, conversationId) => [
        { type: 'Chat', id: 'LIST' },
        { type: 'Chat', id: conversationId },
      ],
    }),

    // Add participant to conversation
    addParticipant: builder.mutation<
      { success: boolean },
      { conversationId: string; participantId: string }
    >({
      query: ({ conversationId, participantId }) => ({
        url: `/chat/conversations/${conversationId}/participants`,
        method: 'POST',
        body: { participantId },
      }),
      invalidatesTags: (result, error, { conversationId }) => [
        { type: 'Chat', id: conversationId },
      ],
    }),

    // Remove participant from conversation
    removeParticipant: builder.mutation<
      { success: boolean },
      { conversationId: string; participantId: string }
    >({
      query: ({ conversationId, participantId }) => ({
        url: `/chat/conversations/${conversationId}/participants/${participantId}`,
        method: 'DELETE',
      }),
      invalidatesTags: (result, error, { conversationId }) => [
        { type: 'Chat', id: conversationId },
      ],
    }),
  }),
});

export const {
  useGetConversationsQuery,
  useGetConversationQuery,
  useCreateConversationMutation,
  useSendMessageMutation,
  useMarkAsReadMutation,
  useGetUnreadCountQuery,
  useDeleteMessageMutation,
  useArchiveConversationMutation,
  useAddParticipantMutation,
  useRemoveParticipantMutation,
} = chatApi;
