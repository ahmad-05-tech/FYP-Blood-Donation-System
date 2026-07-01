import LayoutWrapper from "@/components/layout/LayoutWrapper";
import FloatingChatbot from "@/components/chatbot/FloatingChatbot";
import ReduxProvider from "@/store/provider";
import { Toaster as SonnerToaster } from "sonner";
import { Outlet } from "react-router-dom";
import ScrollToTopOnRouteChange from "@/app/ScrollToTopOnRouteChange";

export default function RootLayout() {
  return (
    <ReduxProvider>
      <ScrollToTopOnRouteChange />
      <LayoutWrapper>
        <Outlet />
      </LayoutWrapper>
      <FloatingChatbot />
      <SonnerToaster position="top-right" richColors />
    </ReduxProvider>
  );
}
