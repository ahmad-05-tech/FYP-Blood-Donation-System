// User info in conversations
export interface ChatUser {
  _id: string;
  name: string;
  email: string;
}

// Message type
export interface ChatMessage {
  _id: string;
  conversationId: string;
  senderId: string | ChatUser;
  content: string;
  attachments?: string[];
  isEdited?: boolean;
  editedAt?: Date;
  isDeleted?: boolean;
  deletedAt?: Date;
  readBy?: string[];
  createdAt: Date;
  updatedAt?: Date;
}

// Conversation type
export interface Conversation {
  _id: string;
  name: string;
  type: 'private' | 'group' | 'support';
  participants: ChatUser[] | string[];
  createdBy?: string | ChatUser;
  lastMessage?: ChatMessage | string;
  lastMessageAt?: Date;
  unreadCount?: number;
  description?: string;
  avatar?: string;
  readAt?: Record<string, Date>;
  isArchived?: boolean;
  archivedAt?: Date;
  mutedBy?: string[];
  createdAt: Date;
  updatedAt?: Date;
}

// Request/Response types
export interface CreateConversationRequest {
  name: string;
  participants: string[];
  type: 'private' | 'group' | 'support';
  description?: string;
  avatar?: string;
}

export interface SendMessageRequest {
  conversationId: string;
  content: string;
  attachments?: string[];
}

export interface MarkAsReadRequest {
  conversationId: string;
  messageIds?: string[];
}

export interface ConversationsResponse {
  data: Conversation[];
  total: number;
}

export interface GetConversationResponse {
  conversation: Conversation;
  messages: ChatMessage[];
  total: number;
}

// Socket.io event types
export interface SocketMessage {
  _id?: string;
  messageId: string;
  conversationId: string;
  senderId: string;
  senderName?: string;
  senderEmail?: string;
  content: string;
  attachments?: string[];
  readBy?: string[];
  isDeleted?: boolean;
  createdAt: Date;
}

export interface UserTypingData {
  userId: string;
  conversationId: string;
}

export interface MessagesReadData {
  userId: string;
  conversationId: string;
  messageIds?: string[];
  timestamp: Date;
}
