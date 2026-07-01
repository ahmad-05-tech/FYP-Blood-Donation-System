import { createBrowserRouter, Navigate, RouterProvider } from "react-router-dom";
import RootLayout from "@/app/RootLayout";

import HomePage from "@/app/page";
import AboutPage from "@/app/about/page";
import CampaignsPage from "@/app/campaigns/page";
import CampaignDetailPage from "@/app/campaign-details/page";
import ContactPage from "@/app/contact/page";
import DonorPage from "@/app/donor/page";
import FaqPage from "@/app/faq/page";
import LoginPage from "@/app/login/page";
import SignupPage from "@/app/signup/page";
import VerifyOtpPage from "@/app/verify-otp/page";
import ChatPage from "@/app/chat/page";
import ChatbotPage from "@/app/chatbot/page";
import PaymentCheckoutPage from "@/app/payment/checkout/page";
import ProtectedRoute from "@/store/features/auth/ProtectedRoute";
import RoleProtectedRoute from "@/store/features/auth/RoleProtectedRoute";

import AdminLayout from "@/app/admin/layout";
import AdminOverviewPage from "@/app/admin/overview/page";
import AdminCampaignsPage from "@/app/admin/campaigns/page";
import AdminComplaintsPage from "@/app/admin/complaints/page";
import AdminDonorsPage from "@/app/admin/donors/page";
import AdminInventoryPage from "@/app/admin/inventory/page";
import AdminRecipientsPage from "@/app/admin/recipients/page";
import AdminReportsPage from "@/app/admin/reports/page";
import AdminRequestsPage from "@/app/admin/requests/page";
import AdminSettingsPage from "@/app/admin/settings/page";
import AdminUsersPage from "@/app/admin/users/page";
import AdminReviewsPage from "@/app/admin/reviews/page";
import AdminExpertsPage from "@/app/admin/experts/page";
import CampaignDonationRequestsPage from "@/app/admin/campaign-donation-requests/page";

import DonorDashboardLayout from "@/app/donor-dashboard/layout";
import DonorDashboardPage from "@/app/donor-dashboard/page";
import DonorAppointmentsPage from "@/app/donor-dashboard/appointments/page";
import DonorHistoryPage from "@/app/donor-dashboard/history/page";
import DonorMessagesPage from "@/app/donor-dashboard/messages/page";
import DonorProfilePage from "@/app/donor-dashboard/profile/page";
import DonorRequestsPage from "@/app/donor-dashboard/requests/page";
import DonorSettingsPage from "@/app/donor-dashboard/settings/page";


const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "about", element: <AboutPage /> },
      { path: "campaigns", element: <CampaignsPage /> },
      { path: "campaigns/:id", element: <CampaignDetailPage /> },
      { path: "contact", element: <ContactPage /> },
      { path: "donor", element: <DonorPage /> },
      { path: "faq", element: <FaqPage /> },
      { path: "login", element: <LoginPage /> },
      { path: "signup", element: <SignupPage /> },
      { path: "verify-otp", element: <VerifyOtpPage /> },
      { path: "chatbot", element: <ChatbotPage /> },
      {
        path: "chat",
        element: (
          <ProtectedRoute>
            <ChatPage />
          </ProtectedRoute>
        ),
      },
      {
        path: "payment/checkout",
        element: (
          <ProtectedRoute>
            <PaymentCheckoutPage />
          </ProtectedRoute>
        ),
      },

      {
        path: "admin",
        element: (
          <RoleProtectedRoute allowedRoles={["admin"]}>
            <AdminLayout />
          </RoleProtectedRoute>
        ),
        children: [
          { index: true, element: <Navigate to="overview" replace /> },
          { path: "overview", element: <AdminOverviewPage /> },
          { path: "campaigns", element: <AdminCampaignsPage /> },
          { path: "complaints", element: <AdminComplaintsPage /> },
          { path: "donors", element: <AdminDonorsPage /> },
          { path: "users", element: <AdminUsersPage /> },
          { path: "inventory", element: <AdminInventoryPage /> },
          { path: "recipients", element: <AdminRecipientsPage /> },
          { path: "reports", element: <AdminReportsPage /> },
          { path: "requests", element: <AdminRequestsPage /> },
          {
            path: "campaign-donation-requests",
            element: <CampaignDonationRequestsPage />,
          },
          { path: "reviews", element: <AdminReviewsPage /> },
          { path: "experts", element: <AdminExpertsPage /> },
          { path: "settings", element: <AdminSettingsPage /> },
        ],
      },

      {
        path: "donor-dashboard",
        element: (
          <RoleProtectedRoute allowedRoles={["user", "donor"]}>
            <DonorDashboardLayout />
          </RoleProtectedRoute>
        ),
        children: [
          { index: true, element: <DonorDashboardPage /> },
          { path: "appointments", element: <DonorAppointmentsPage /> },
          { path: "history", element: <DonorHistoryPage /> },
          { path: "messages", element: <DonorMessagesPage /> },
          { path: "profile", element: <DonorProfilePage /> },
          { path: "requests", element: <DonorRequestsPage /> },
          { path: "settings", element: <DonorSettingsPage /> },
        ],
      },
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}
