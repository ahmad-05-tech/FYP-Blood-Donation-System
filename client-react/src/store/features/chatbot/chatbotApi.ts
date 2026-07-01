import { baseApi } from '@/store/api/baseApi';

export type AskChatbotRequest = {
  message: string;
  sessionId?: string;
};

export type AskChatbotResponse = {
  reply: string;
  intent: string | null;
  source: 'fallback' | 'server-rules' | 'database-tools' | 'openai' | 'gemini';
  confidence: number;
};

export const chatbotApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    askChatbot: builder.mutation<AskChatbotResponse, AskChatbotRequest>({
      query: (body) => ({
        url: '/chatbot/ask',
        method: 'POST',
        body,
      }),
    }),
  }),
});

export const { useAskChatbotMutation } = chatbotApi;
