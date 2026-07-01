import { useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { useCreateConversationMutation } from '@/store/features/chat/chatApi';
import { setActiveConversation } from '@/store/features/chat/chatSlice';

interface InitiateChatParams {
  participantId: string;
  participantName: string;
  participantEmail: string;
}

export const useInitiateChat = () => {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { accessToken, isHydrated, user } = useAppSelector((state) => state.auth);
  const [createConversation, { isLoading }] = useCreateConversationMutation();

  const initiateChat = useCallback(
    async ({ participantId, participantName, participantEmail }: InitiateChatParams) => {
      // Check if user is hydrated and authenticated
      if (!isHydrated) {
        return { success: false, error: 'User not loaded' };
      }

      if (!accessToken || !user) {
        router.push(`/login?next=${encodeURIComponent('/chat')}`);
        return { success: false, error: 'Not authenticated' };
      }

      try {
        // Create a private conversation following the naming pattern
        const currentUserId = user.sub;
        const conversationName = `Chat with ${participantName}`;

        const response = await createConversation({
          name: conversationName,
          participants: [currentUserId, participantId],
          type: 'private',
        }).unwrap();

        // Set as active conversation
        dispatch(setActiveConversation(response._id));

        // Navigate to chat page with the conversation pre-selected
        router.push(`/chat?conversation=${response._id}`);

        return {
          success: true,
          conversationId: response._id,
        };
      } catch (error) {
        console.error('Failed to initiate chat:', error);
        return {
          success: false,
          error: error instanceof Error ? error.message : 'Failed to create conversation',
        };
      }
    },
    [accessToken, isHydrated, user, createConversation, dispatch, router],
  );

  return {
    initiateChat,
    isLoading,
  };
};
