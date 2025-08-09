import React, { useState } from 'react';
import { Menu } from 'lucide-react';
import { Sidebar } from './components/Sidebar';
import { ChatArea } from './components/ChatArea';
import { useChat } from './hooks/useChat';

function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const {
    conversations,
    activeConversation,
    activeConversationId,
    isTyping,
    createNewChat,
    selectConversation,
    sendMessage,
  } = useChat();

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* Mobile menu button */}
      <button
        onClick={toggleMobileMenu}
        className="fixed top-4 left-4 z-50 lg:hidden p-2 bg-gray-800 text-white rounded-lg shadow-lg"
      >
        <Menu className="w-6 h-6" />
      </button>

      {/* Sidebar */}
      <Sidebar
        conversations={conversations}
        activeConversationId={activeConversationId}
        onSelectConversation={selectConversation}
        onNewChat={createNewChat}
        isMobileMenuOpen={isMobileMenuOpen}
        onToggleMobileMenu={toggleMobileMenu}
      />

      {/* Main Chat Area */}
      <div className="flex-1 lg:ml-0">
        <ChatArea
          messages={activeConversation?.messages || []}
          onSendMessage={sendMessage}
          isTyping={isTyping}
          conversationTitle={activeConversation?.title || 'New Chat'}
        />
      </div>
    </div>
  );
}

export default App;