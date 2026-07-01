import { useEffect, useRef, useCallback, useState } from 'react';
import { useSelector } from 'react-redux';
import { io, Socket } from 'socket.io-client';
import type { SocketMessage, UserTypingData, MessagesReadData } from '@/store/features/chat/chat.types';
import type { RootState } from '@/store/store';

interface UseSocketIoOptions {
  onMessageReceived?: (message: SocketMessage) => void;
  onUserTyping?: (data: UserTypingData) => void;
  onUserStoppedTyping?: (data: UserTypingData) => void;
  onMessagesRead?: (data: MessagesReadData) => void;
  onUserJoined?: (data: { userId: string; timestamp: Date }) => void;
  onUserLeft?: (data: { userId: string; timestamp: Date }) => void;
  onError?: (error: { message: string }) => void;
  onConnected?: (data: { userId: string; socketId: string }) => void;
  onDisconnected?: () => void;
}

let globalSocket: Socket | null = null;
let registeredSocket: Socket | null = null;
const subscribers = new Set<React.MutableRefObject<UseSocketIoOptions>>();

const forEachSubscriber = (fn: (opts: UseSocketIoOptions) => void) => {
  subscribers.forEach((ref) => {
    try {
      fn(ref.current);
    } catch {
      // ignore subscriber errors
    }
  });
};

const ensureSocketListeners = (socket: Socket) => {
  if (registeredSocket === socket) {
    return;
  }

  if (registeredSocket) {
    registeredSocket.removeAllListeners();
  }

  registeredSocket = socket;

  // Connection events
  socket.on('connect', () => {
    forEachSubscriber((opts) =>
      opts.onConnected?.({ userId: '', socketId: socket.id || '' }),
    );
  });

  // Server-level confirmation (includes userId)
  socket.on('connected', (data: { userId: string; socketId: string }) => {
    forEachSubscriber((opts) => opts.onConnected?.(data));
  });

  socket.on('disconnect', () => {
    forEachSubscriber((opts) => opts.onDisconnected?.());
  });

  socket.on('connect_error', (error) => {
    console.error('🔴 Socket connection error:', error);
    forEachSubscriber((opts) =>
      opts.onError?.({ message: error.message || 'Connection error' }),
    );
  });

  // Room events
  socket.on('roomJoined', (data) => {
    void data;
  });

  socket.on('roomLeft', (data) => {
    void data;
  });

  // Message events
  socket.on('messageReceived', (message: SocketMessage) => {
    forEachSubscriber((opts) => opts.onMessageReceived?.(message));
  });

  // Typing events
  socket.on('userTyping', (data: UserTypingData) => {
    forEachSubscriber((opts) => opts.onUserTyping?.(data));
  });

  socket.on('userStoppedTyping', (data: UserTypingData) => {
    forEachSubscriber((opts) => opts.onUserStoppedTyping?.(data));
  });

  // Read status events
  socket.on('messagesRead', (data: MessagesReadData) => {
    forEachSubscriber((opts) => opts.onMessagesRead?.(data));
  });

  // User presence events
  socket.on('userJoined', (data: { userId: string; timestamp: Date }) => {
    forEachSubscriber((opts) => opts.onUserJoined?.(data));
  });

  socket.on('userLeft', (data: { userId: string; timestamp: Date }) => {
    forEachSubscriber((opts) => opts.onUserLeft?.(data));
  });

  // Error events
  socket.on('error', (error: { message: string }) => {
    console.error('🔴 Socket error event:', error);
    forEachSubscriber((opts) => opts.onError?.(error));
  });
};

export const useSocketIo = (options: UseSocketIoOptions = {}) => {
  const socketRef = useRef<Socket | null>(null);
  const accessToken = useSelector((state: RootState) => state.auth.accessToken);
  const optionsRef = useRef(options);
  const [socket, setSocket] = useState<Socket | null>(() => globalSocket);
  const [isConnected, setIsConnected] = useState(() => globalSocket?.connected ?? false);

  // Keep options ref updated to avoid stale closures
  useEffect(() => {
    optionsRef.current = options;
  }, [options]);

  // Register this hook instance as a subscriber
  useEffect(() => {
    subscribers.add(optionsRef);
    return () => {
      subscribers.delete(optionsRef);
    };
  }, []);

  // Initialize socket connection
  useEffect(() => {
    if (!accessToken) {
      return;
    }

    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';

    if (!globalSocket) {
      globalSocket = io(`${apiUrl}/chat`, {
        auth: {
          token: accessToken,
        },
        reconnection: true,
        reconnectionDelay: 1000,
        reconnectionDelayMax: 5000,
        reconnectionAttempts: 5,
        forceNew: false,
        multiplex: true,
      });
    } else {
      // Update auth token for existing socket (important after login/refresh)
      globalSocket.auth = { token: accessToken };
      if (!globalSocket.connected) {
        globalSocket.connect();
      }
    }

    socketRef.current = globalSocket;
    if (socket !== globalSocket) {
      queueMicrotask(() => setSocket(globalSocket));
    }
    queueMicrotask(() => setIsConnected(Boolean(globalSocket?.connected)));
    ensureSocketListeners(globalSocket);

    return () => {
      // Don't disconnect global socket on unmount - keep it alive for other components
      // socket.disconnect();
    };
  }, [accessToken, socket]);

  useEffect(() => {
    if (!socket) {
      return;
    }

    const handleConnect = () => setIsConnected(true);
    const handleDisconnect = () => setIsConnected(false);

    socket.on('connect', handleConnect);
    socket.on('disconnect', handleDisconnect);

    return () => {
      socket.off('connect', handleConnect);
      socket.off('disconnect', handleDisconnect);
    };
  }, [socket]);

  // Join a room
  const joinRoom = useCallback((conversationId: string) => {
    if (socketRef.current) {
      socketRef.current.emit('joinRoom', { conversationId });
    }
  }, []);

  // Leave a room
  const leaveRoom = useCallback((conversationId: string) => {
    if (socketRef.current) {
      socketRef.current.emit('leaveRoom', { conversationId });
    }
  }, []);

  // Send a message
  const sendMessage = useCallback(
    (conversationId: string, content: string, attachments: string[] = []) => {
      if (socketRef.current?.connected) {
        socketRef.current.emit('sendMessage', {
          conversationId,
          content,
          attachments,
        });
      }
    },
    [],
  );

  // Mark messages as read
  const markAsRead = useCallback(
    (conversationId: string, messageIds?: string[]) => {
      if (socketRef.current?.connected) {
        socketRef.current.emit('markAsRead', {
          conversationId,
          messageIds,
        });
      }
    },
    [],
  );

  // Emit typing indicator
  const emitTyping = useCallback((conversationId: string) => {
    if (socketRef.current?.connected) {
      socketRef.current.emit('typing', { conversationId });
    }
  }, []);

  // Emit stop typing
  const emitStopTyping = useCallback((conversationId: string) => {
    if (socketRef.current?.connected) {
      socketRef.current.emit('stopTyping', { conversationId });
    }
  }, []);

  // Disconnect
  const disconnect = useCallback(() => {
    if (socketRef.current) {
      socketRef.current.disconnect();
      socketRef.current = null;
      globalSocket = null;
      queueMicrotask(() => {
        setSocket(null);
        setIsConnected(false);
      });
    }
  }, []);

  return {
    socket,
    joinRoom,
    leaveRoom,
    sendMessage,
    markAsRead,
    emitTyping,
    emitStopTyping,
    disconnect,
    isConnected,
  };
};
