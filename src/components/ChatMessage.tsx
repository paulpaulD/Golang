import React from 'react';
import { Bot, User } from 'lucide-react';
import { Message } from '../types/chat';

interface ChatMessageProps {
  message: Message;
  isTyping?: boolean;
}

export const ChatMessage: React.FC<ChatMessageProps> = ({ message, isTyping = false }) => {
  const isBot = message.isBot;
  
  return (
    <div className={`flex gap-4 p-4 ${isBot ? 'bg-gray-50' : 'bg-white'}`}>
      <div className="flex-shrink-0">
        <div className={`
          w-8 h-8 rounded-full flex items-center justify-center
          ${isBot ? 'bg-blue-600 text-white' : 'bg-gray-600 text-white'}
        `}>
          {isBot ? <Bot className="w-5 h-5" /> : <User className="w-5 h-5" />}
        </div>
      </div>
      
      <div className="flex-1 min-w-0">
        <div className="text-sm text-gray-600 mb-1">
          {isBot ? 'Assistant' : 'You'}
        </div>
        <div className="prose prose-sm max-w-none">
          {isTyping ? (
            <div className="flex items-center gap-2">
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" 
                     style={{ animationDelay: '0ms' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" 
                     style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" 
                     style={{ animationDelay: '300ms' }}></div>
              </div>
              <span className="text-gray-500 text-xs">Thinking...</span>
            </div>
          ) : (
            <p className="text-gray-800 leading-relaxed whitespace-pre-wrap">
              {message.content}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};