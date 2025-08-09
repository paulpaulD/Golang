import React from 'react';
import { MessageSquare, Plus, Menu, X } from 'lucide-react';
import { Conversation } from '../types/chat';

interface SidebarProps {
  conversations: Conversation[];
  activeConversationId: string;
  onSelectConversation: (id: string) => void;
  onNewChat: () => void;
  isMobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  conversations,
  activeConversationId,
  onSelectConversation,
  onNewChat,
  isMobileMenuOpen,
  onToggleMobileMenu,
}) => {
  const formatTime = (date: Date) => {
    const now = new Date();
    const diffInHours = (now.getTime() - date.getTime()) / (1000 * 60 * 60);
    
    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${Math.floor(diffInHours)}h ago`;
    if (diffInHours < 168) return `${Math.floor(diffInHours / 24)}d ago`;
    return date.toLocaleDateString();
  };

  const sidebarClasses = `
    fixed top-0 left-0 h-full w-80 bg-gray-800 border-r border-gray-700 
    transform transition-transform duration-300 ease-in-out z-50
    ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
    lg:translate-x-0 lg:relative lg:z-auto
  `;

  return (
    <>
      {/* Mobile overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onToggleMobileMenu}
        />
      )}
      
      <div className={sidebarClasses}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-700">
            <h1 className="text-white text-lg font-semibold">Chat History</h1>
            <button
              onClick={onToggleMobileMenu}
              className="lg:hidden text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* New Chat Button */}
          <div className="p-4">
            <button
              onClick={onNewChat}
              className="w-full flex items-center gap-3 px-4 py-3 bg-gray-700 hover:bg-gray-600 
                         text-white rounded-lg transition-colors duration-200"
            >
              <Plus className="w-5 h-5" />
              <span>New Chat</span>
            </button>
          </div>

          {/* Conversations List */}
          <div className="flex-1 overflow-y-auto px-4 pb-4">
            <div className="space-y-2">
              {conversations.length === 0 ? (
                <div className="text-gray-400 text-sm text-center py-8">
                  No conversations yet. Start a new chat!
                </div>
              ) : (
                conversations.map((conversation) => (
                  <button
                    key={conversation.id}
                    onClick={() => onSelectConversation(conversation.id)}
                    className={`
                      w-full text-left p-3 rounded-lg transition-all duration-200
                      hover:bg-gray-700 group
                      ${activeConversationId === conversation.id 
                        ? 'bg-gray-700 border-l-4 border-blue-500' 
                        : 'hover:translate-x-1'
                      }
                    `}
                  >
                    <div className="flex items-start gap-3">
                      <MessageSquare className="w-4 h-4 text-gray-400 mt-1 flex-shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="text-white text-sm font-medium truncate mb-1">
                          {conversation.title}
                        </div>
                        <div className="text-gray-400 text-xs">
                          {formatTime(conversation.lastMessageTime)}
                        </div>
                      </div>
                    </div>
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};