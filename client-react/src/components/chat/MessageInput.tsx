import React, { useState, useRef, useEffect } from 'react';
import { FaPaperPlane } from 'react-icons/fa6';

interface MessageInputProps {
  onSend: (content: string) => void;
  onTyping?: () => void;
  onStopTyping?: () => void;
  disabled?: boolean;
  isLoading?: boolean;
}

export const MessageInput: React.FC<MessageInputProps> = ({
  onSend,
  onTyping,
  onStopTyping,
  disabled = false,
  isLoading = false,
}) => {
  const [content, setContent] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const typingTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);

    // Emit typing indicator
    if (!isTyping && content.length > 0) {
      setIsTyping(true);
      onTyping?.();
    }

    // Reset typing timeout
    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }

    typingTimeoutRef.current = setTimeout(() => {
      setIsTyping(false);
      onStopTyping?.();
    }, 2000);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();

    if (!content.trim()) {
      return;
    }

    onSend(content.trim());
    setContent('');
    setIsTyping(false);
    onStopTyping?.();

    if (typingTimeoutRef.current) {
      clearTimeout(typingTimeoutRef.current);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend(e as any);
    }
  };

  useEffect(() => {
    return () => {
      if (typingTimeoutRef.current) {
        clearTimeout(typingTimeoutRef.current);
      }
    };
  }, []);

  return (
    <form onSubmit={handleSend} className="border-t border-gray-200 bg-white px-3 py-3 sm:px-4 md:px-6 md:py-4 flex-shrink-0">
      <div className="flex gap-2 sm:gap-3 items-end">
        <textarea
          value={content}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          placeholder="Message..."
          disabled={disabled || isLoading}
          className="flex-1 resize-none rounded-2xl border border-gray-300 px-3 py-2 sm:px-4 sm:py-3 text-sm md:text-base focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed max-h-24"
          rows={1}
        />
        <button
          type="submit"
          disabled={!content.trim() || disabled || isLoading}
          className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed text-white rounded-full p-2 sm:p-3 transition-colors flex-shrink-0"
          title="Send message (Enter)"
        >
          <FaPaperPlane size={16} className="sm:w-4 sm:h-4 md:w-5 md:h-5" />
        </button>
      </div>
    </form>
  );
};
