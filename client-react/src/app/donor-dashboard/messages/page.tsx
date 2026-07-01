"use client";

import { ChatApp } from "@/components/chat";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { chatApi } from "@/store/features/chat/chatApi";

export default function MessagesPage() {
  const dispatch = useDispatch();

  // Refresh conversations on mount to ensure latest conversations are visible
  useEffect(() => {
    // Invalidate the conversation list cache to refetch
    dispatch(
      chatApi.util.invalidateTags([
        { type: 'Chat', id: 'LIST' }
      ])
    );

    // Also set up periodic refresh every 10 seconds while on this page
    const refreshInterval = setInterval(() => {
      dispatch(
        chatApi.util.invalidateTags([
          { type: 'Chat', id: 'LIST' }
        ])
      );
    }, 10000);

    return () => clearInterval(refreshInterval);
  }, [dispatch]);

  return (
    <div className="w-full h-screen bg-gray-50">
      <ChatApp />
    </div>
  );
}
