"use client";

import { ChatApp } from "@/components/chat";
import { useSelector, useDispatch } from "react-redux";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import { setActiveConversation } from "@/store/features/chat/chatSlice";
import type { RootState } from "@/store/store";

export default function ChatPage() {
  const searchParams = useSearchParams();
  const dispatch = useDispatch();
  const accessToken = useSelector((state: RootState) => state.auth.accessToken);

  // Handle conversation parameter from URL (e.g., from donor profile)
  useEffect(() => {
    const conversationId = searchParams.get("conversation");
    if (conversationId && accessToken) {
      dispatch(setActiveConversation(conversationId));
    }
  }, [searchParams, accessToken, dispatch]);

  return (
    <div className="w-screen h-screen bg-white overflow-hidden">
      <ChatApp />
    </div>
  );
}
