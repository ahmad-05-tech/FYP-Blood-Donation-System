# Blood Donation System - Complete Functionality Guide

This document provides full project-level technical and functional documentation for the Blood Donation System, covering frontend, backend, architecture, modules, routes, APIs, data models, security, integrations, and testing.

## 1. Project Overview

Blood Donation System is a full-stack web platform built to manage blood donation operations, donor-recipient interactions, admin workflows, campaigns, communication, and payment support in one integrated environment.

### 1.1 Primary Goals
- Digitize donor registration and profile management.
- Manage blood requests and donor availability.
- Provide role-based dashboards for admin and donors.
- Enable real-time communication through chat.
- Support secure online payment processing.
- Provide chatbot-based user support.
- Track and handle contact/complaint submissions.

### 1.2 High-Level Stack
- Frontend: React 19, TypeScript, Vite, React Router, Redux Toolkit, RTK Query, TailwindCSS, Framer Motion.
- Backend: NestJS 11, TypeScript, MongoDB (Mongoose), Passport JWT, Socket.IO, Stripe.
- Communication: REST APIs + WebSocket gateway.

## 2. Repository Structure

- client-react/: SPA frontend application.
- server/: NestJS backend API and WebSocket server.
- Project Final Report.docx / generated report files.

## 3. Frontend Complete Documentation

## 3.1 Core Frontend Architecture
- Entry: src/main.tsx -> src/App.tsx router.
- Routing: createBrowserRouter with nested layouts.
- State: Redux store in src/store/store.ts.
- API layer: RTK Query base API in src/store/api/baseApi.ts.
- Authentication state: src/store/features/auth.

## 3.2 Global Frontend Features
- Token-aware API requests with Authorization header.
- Automatic token refresh on 401 via /auth/refresh.
- ProtectedRoute for authenticated views.
- RoleProtectedRoute for role-level access control.
- Toast notifications and animated feedback.
- Responsive layouts and dashboard shells.

## 3.3 Frontend Route Map (All Pages)

### Public/General Routes
- / -> Home page.
- /about -> About page.
- /campaigns -> Campaign listing.
- /campaigns/:id -> Campaign details page.
- /contact -> Contact form and contact information.
- /donor -> Donor awareness/registration-oriented page.
- /faq -> Frequently asked questions.
- /login -> User login.
- /signup -> User signup.
- /verify-otp -> OTP verification for signup flow.

### Authenticated Shared Routes
- /chat -> Real-time chat page (protected).
- /payment/checkout -> Stripe checkout page (protected).

### Admin Routes (Role-Protected: admin)
- /admin/overview
- /admin/campaigns
- /admin/complaints
- /admin/donors
- /admin/users
- /admin/inventory
- /admin/recipients
- /admin/reports
- /admin/requests
- /admin/campaign-donation-requests
- /admin/reviews
- /admin/experts
- /admin/settings

### Donor Dashboard Routes (Role-Protected: user or donor)
- /donor-dashboard
- /donor-dashboard/appointments
- /donor-dashboard/history
- /donor-dashboard/messages
- /donor-dashboard/profile
- /donor-dashboard/requests
- /donor-dashboard/settings

## 3.4 Authentication Flows (Frontend)

### Signup + OTP
1. User fills signup form.
2. Frontend calls sendOtp mutation.
3. Pending signup info stored temporarily.
4. User enters OTP in verify page.
5. Frontend calls verifyOtp then signup.
6. Tokens are persisted and user profile is fetched.

### Login
1. User submits email/password.
2. Frontend receives access/refresh tokens.
3. Tokens are stored in local storage via authSlice.
4. getMe endpoint fetches user identity and role.

### Token Refresh
- Implemented in baseApi baseQueryWithReauth.
- On 401, frontend posts refreshToken + userId to /auth/refresh.
- Retries original request if refresh succeeds.

### Logout
- Frontend calls /auth/logout and always clears local credentials.

## 3.5 Admin UI Functional Coverage
- Admin dashboard and analytics summary.
- Donor management (list/create/update/status/delete).
- Request management and status workflow.
- Recipient management.
- Campaign CRUD and campaign donation request review.
- Inventory view and adjustment.
- Complaints listing/status resolution/delete.
- Reports listing/export and review moderation.
- Experts profile management.
- Notification panel integration.

## 3.6 Donor Dashboard Functional Coverage
- Profile viewing and update.
- Appointment creation and cancellation.
- Donation history.
- Blood request creation and status management.
- Settings and notification preferences.
- Donor-specific topbar and notifications.

## 3.7 Real-Time Chat (Frontend)
- Custom hook useSocketIo manages a singleton socket.
- Namespace: /chat.
- Events handled:
  - connected
  - messageReceived
  - userTyping / userStoppedTyping
  - messagesRead
  - userJoined / userLeft
  - error
- Room actions:
  - joinRoom
  - leaveRoom
- Message actions:
  - sendMessage
  - markAsRead

## 3.8 Payment (Frontend)
- StripeProvider initializes Stripe Elements.
- PaymentForm flow:
  1. Create payment intent from backend.
  2. Confirm card payment client-side via Stripe.
  3. Confirm payment server-side.
  4. Show success or error state.
- Supports payment types:
  - blood_purchase
  - donation_support
  - campaign

## 3.9 Contact & Communication Features
- Contact form uses frontend utility and backend contact API integration.
- Feedback via animated status and toast messages.

## 3.11 Notable Frontend Utilities & Components
- `useInitiateChat` hook: helper for chat initialization and conversation bootstrap (src/hooks/useInitiateChat.ts).
- Socket helper: `src/lib/useSocketIo.ts` — singleton socket manager used across chat UI and donor dashboard.
- Email helper: `src/lib/emailjs.ts` — EmailJS integration used for contact form and fallback email sending from the frontend.
- Public configuration: `src/lib/publicConfig.ts` — centralized feature flags and public runtime config.
- Payment components: `src/components/payment/*` (StripeProvider, PaymentForm, DonationSupport, BloodPurchase).
- Chat components: `src/components/chat/*` (ChatApp, ChatWindow, MessageList, MessageInput, ConversationList).
- Chatbot UI: `src/components/chatbot/FloatingChatbot.tsx` — floating prompt to access chatbot anywhere in the app.
- Dashboard building blocks: `src/components/common/dashboard/*` (sidebar, topbar, KPI cards, modals, appointment modal).

## 3.10 Frontend State Slices
- auth: tokens, user profile, hydration state.
- chat: active conversation, typing users, socket status, loading/error.

## 4. Backend Complete Documentation

## 4.1 Backend Core Architecture
- Bootstrap in src/main.ts with:
  - CORS enabled.
  - Global ValidationPipe.
  - rawBody support enabled for secure webhook verification.
- Root module: src/app.module.ts imports all domain modules.

## 4.2 Backend Modules
- AuthModule
- UserModule
- DonorModule
- AdminModule
- ChatModule
- PaymentModule
- ChatbotModule
- ContactModule
- MailModuleModule

## 4.3 Authentication & Authorization

### Auth Methods
- POST /auth/send-otp
- POST /auth/verify-otp
- POST /auth/signup
- POST /auth/login
- POST /auth/refresh
- GET /auth/me (JWT protected)
- POST /auth/logout (JWT protected, now uses authenticated user)

### Security Controls
- Password and refresh tokens hashed with bcrypt.
- JWT access + refresh token strategy.
- Roles guard for admin routes.
- OptionalJwtAuthGuard for chatbot personalization.

## 4.4 User Management API
- PATCH /user/password (JWT)
- DELETE /user/me (JWT)

## 4.5 Donor API Coverage
- GET /donors (public list)
- GET /donors/me
- POST /donors/upload-signature
- GET /donors/dashboard
- GET /donors/appointments
- POST /donors/appointments
- PATCH /donors/appointments/:appointmentId/cancel
- GET /donors/history
- GET /donors/requests
- POST /donors/requests
- PATCH /donors/requests/:requestId/status
- GET /donors/settings
- PATCH /donors/settings
- POST /donors (create donor profile)
- PATCH /donors/me (update profile)

## 4.6 Admin API Coverage (Role: admin)
- GET /admin/dashboard
- GET /admin/stats
- GET /admin/complaints
- PATCH /admin/complaints/:id/status
- DELETE /admin/complaints/:id
- GET /admin/reports
- GET /admin/reports/export
- GET /admin/donors
- POST /admin/donors
- PATCH /admin/donors/:id
- PATCH /admin/donors/:id/status
- DELETE /admin/donors/:id
- GET /admin/requests
- POST /admin/requests
- PATCH /admin/requests/:id
- PATCH /admin/requests/:id/status
- DELETE /admin/requests/:id
- GET /admin/recipients
- POST /admin/recipients
- PATCH /admin/recipients/:id
- PATCH /admin/recipients/:id/status
- DELETE /admin/recipients/:id
- GET /admin/campaigns
- POST /admin/campaigns
- PATCH /admin/campaigns/:id
- DELETE /admin/campaigns/:id
- GET /admin/reviews
- PATCH /admin/reviews/:id/status
- DELETE /admin/reviews/:id
- GET /admin/experts
- POST /admin/experts
- PATCH /admin/experts/:id
- DELETE /admin/experts/:id
- GET /admin/inventory
- PATCH /admin/inventory/:bloodType
- GET /admin/campaign-donation-requests
- PATCH /admin/campaign-donation-requests/:id/status
- DELETE /admin/campaign-donation-requests/:id
- GET /admin/notifications

## 4.7 Public Content APIs
- GET /campaigns
- GET /campaigns/:id
- POST /campaigns/:id/donate-intent
- GET /experts
- GET /reviews
- POST /reviews

## 4.8 Chat APIs + Gateway

### REST Chat Endpoints (JWT)
- POST /chat/conversations
- GET /chat/conversations
- GET /chat/conversations/:conversationId
- POST /chat/messages
- POST /chat/messages/mark-read
- GET /chat/unread-count
- DELETE /chat/messages/:messageId
- POST /chat/conversations/:conversationId/archive
- POST /chat/conversations/:conversationId/participants
- DELETE /chat/conversations/:conversationId/participants/:participantId

### Socket Gateway
- Namespace: /chat
- Token verification at connection.
- Room and message event orchestration.
- Typing/read-status propagation.

## 4.9 Payment API Coverage
- POST /api/payments/create-intent (JWT)
- POST /api/payments/confirm (JWT)
- GET /api/payments/:id (JWT, ownership enforced)
- GET /api/payments (JWT)
- POST /api/payments/:id/refund (JWT, ownership enforced)
- POST /api/payments/webhook (public, now supports Stripe signature verification with raw body)

## 4.10 Contact API
- POST /contact/messages
- Stores data into complaint model with pending status for admin workflow.

## 4.11 Chatbot API
- GET /chatbot/health
- POST /chatbot/ask (optional JWT context)
- Chatbot can return sources such as fallback/server-rules/database-tools/openai/gemini.

## 4.12 Mail & Upload Modules
- Mail module (`mail-module`) provides server-side email sending utilities used for OTP delivery, contact confirmations, and admin notifications. It exposes service primitives consumed by `AuthModule` and `ContactModule` and can be adapted for templated messages and transactional emails.
- Upload support (frontend + backend): client uses Cloudinary for image uploads and the backend contains helpers and routes for upload signatures and donor signature uploads (see donor upload endpoints and admin upload helpers used in inventory/campaign flows).

## 5. Data Models (MongoDB/Mongoose)

Primary schema set:
- User
- Donor
- DonorAppointment
- BloodRequest
- AdminRequest
- AdminComplaint
- AdminRecipient
- AdminInventory
- AdminCampaign
- AdminReview
- AdminExpert
- Conversation
- Message
- Payment

Key examples:
- User: name, email, password, role, refreshToken.
- Conversation: participants, type, lastMessage, archived state, readAt map.
- Message: conversationId, senderId, content, attachments, readBy.
- Payment: amount, currency, status, userId, paymentType, metadata.

## 6. External Integrations

- Stripe:
  - Payment intents, confirmation, refunds, webhook events.
- Socket.IO:
  - Real-time messaging and room events.
- Email service:
  - OTP delivery and email workflows.
- Cloudinary:
  - Upload signature and image upload support.
- AI provider APIs:
  - Chatbot response generation with fallback path.
- EmailJS (frontend utility):
  - Contact-related mail helper configuration.

## 7. Security and Professional Hardening Implemented

These improvements were implemented to make the system more production-grade:

1. Role-based route protection in frontend
- Added RoleProtectedRoute.
- Enforced admin-only access for /admin route tree.
- Enforced donor/user roles for /donor-dashboard route tree.

2. Secured logout endpoint
- Backend /auth/logout now requires JWT and uses authenticated user subject instead of body-supplied ID.

3. Fixed JWT identity consistency in payment flows
- Payment controller now reads user ID from req.user.sub fallback req.user.id.

4. Enforced payment ownership
- Payment detail and refund operations are now scoped to the authenticated user.

5. Stripe webhook verification support
- Enabled rawBody in Nest bootstrap.
- Added Stripe signature verification path in webhook endpoint.

6. Chat gateway secret consistency
- Socket token verification now uses JWT_SECRET fallback ACCESS_TOKEN_SECRET.

## 8. Testing Status

Backend automated test artifacts present:
- src/app.controller.spec.ts
- src/auth/auth.controller.spec.ts
- src/auth/auth.service.spec.ts
- src/chat/chat.gateway.spec.ts
- src/chatbot/chatbot.controller.spec.ts
- src/chatbot/chatbot.service.spec.ts
- src/mail-module/mail-module.service.spec.ts
- src/user/user.controller.spec.ts
- src/user/user.service.spec.ts
- test/app.e2e-spec.ts

Current observation:
- Tests are mostly smoke-level.
- Frontend automated tests are currently not present.

## 9. Environment Configuration Checklist

Important backend env values:
- PORT
- HOST
- CLIENT_URL
- DB_URL
- JWT_SECRET or ACCESS_TOKEN_SECRET
- JWT_REFRESH_SECRET or REFRESH_TOKEN_SECRET
- STRIPE_SECRET_KEY
- STRIPE_WEBHOOK_SECRET (recommended)
- Cloudinary keys
- Chatbot provider keys

Important frontend env values:
- VITE_API_URL
- VITE_STRIPE_PUBLIC_KEY (or NEXT_PUBLIC_STRIPE_PUBLIC_KEY)
- EmailJS config values

## 10. Operational Flows (End-to-End)

### 10.1 User Registration to Donor Dashboard
1. Signup request -> OTP send.
2. OTP verify -> signup finalize.
3. Login -> token store.
4. Role-protected donor dashboard access.
5. Donor profile create/update and appointments/requests.

### 10.2 Admin Operations Flow
1. Admin login.
2. Access /admin routes through role guard.
3. Manage donors, recipients, requests, campaigns, reviews, experts, inventory.
4. Handle complaints and campaign donation requests.

### 10.3 Chat Flow
1. User enters chat page.
2. Socket authenticated and connected.
3. User joins conversation room.
4. Message/typing/read events propagate in real time.

### 10.4 Payment Flow
1. User opens checkout.
2. Create payment intent.
3. Stripe card confirmation.
4. Server confirmation and status update.
5. Optional webhook updates for asynchronous events.

## 11. Remaining Recommended Enhancements (Future Advanced Steps)

- Add frontend automated tests (RTL + Vitest).
- Add backend domain-level tests for auth/payment/chat service logic.
- Add centralized request/response logging and correlation IDs.
- Add API rate limiting for auth and chatbot endpoints.
- Add audit trail for admin actions.
- Add alerting/monitoring dashboard (Sentry/Prometheus/Grafana stack).
- Add CI/CD pipeline with lint/test/build gates.

## 12. File-Level Key Entry Points

Frontend:
- src/App.tsx
- src/store/store.ts
- src/store/api/baseApi.ts
- src/store/features/auth/*
- src/lib/useSocketIo.ts
- src/components/payment/*
 - src/hooks/useInitiateChat.ts
 - src/lib/emailjs.ts
 - src/lib/publicConfig.ts
 - src/components/chatbot/FloatingChatbot.tsx
 - src/components/chat/*

Backend:
- src/main.ts
- src/app.module.ts
- src/auth/*
- src/admin/*
- src/donor/*
- src/chat/*
- src/payment/*
- src/chatbot/*
- src/contact/*

## 13. Project Completion Note

Core full-stack functionality is in place, and critical professional/security gaps identified during audit were implemented. The system now has stronger access control, safer payment operations, and improved webhook integrity support, while preserving existing feature coverage across donor, admin, chat, chatbot, and payment modules.
