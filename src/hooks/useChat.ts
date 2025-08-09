import { useState, useCallback } from 'react';
import { Conversation, Message } from '../types/chat';
import { 
  createMessage, 
  createConversation, 
  generateConversationTitle,
  generateAIResponse 
} from '../utils/chatUtils';

export const useChat = () => {
  const [conversations, setConversations] = useState<Conversation[]>([]);
  const [activeConversationId, setActiveConversationId] = useState<string>('');
  const [isTyping, setIsTyping] = useState(false);

  const activeConversation = conversations.find(c => c.id === activeConversationId);

  const createNewChat = useCallback(() => {
    const newConversation = createConversation('New Chat');
    setConversations(prev => [newConversation, ...prev]);
    setActiveConversationId(newConversation.id);
  }, []);

  const selectConversation = useCallback((id: string) => {
    setActiveConversationId(id);
  }, []);

  const sendMessage = useCallback(async (content: string) => {
    if (!activeConversationId) {
      createNewChat();
      return;
    }

    const userMessage = createMessage(content, false);
    
    // Add user message
    setConversations(prev => prev.map(conv => {
      if (conv.id === activeConversationId) {
        const updatedConv = {
          ...conv,
          messages: [...conv.messages, userMessage],
          lastMessageTime: new Date(),
        };
        
        // Update title if this is the first message
        if (conv.messages.length === 0) {
          updatedConv.title = generateConversationTitle(content);
        }
        
        return updatedConv;
      }
      return conv;
    }));

    // Show typing indicator
    setIsTyping(true);

    try {
      // Generate AI response
      const aiResponseContent = await generateAIResponse(content);
      const aiMessage = createMessage(aiResponseContent, true);

      // Add AI response
      setConversations(prev => prev.map(conv => {
        if (conv.id === activeConversationId) {
          return {
            ...conv,
            messages: [...conv.messages, aiMessage],
            lastMessageTime: new Date(),
          };
        }
        return conv;
      }));
    } catch (error) {
      console.error('Error generating AI response:', error);
      const errorMessage = createMessage('Sorry, I encountered an error. Please try again.', true);
      
      setConversations(prev => prev.map(conv => {
        if (conv.id === activeConversationId) {
          return {
            ...conv,
            messages: [...conv.messages, errorMessage],
            lastMessageTime: new Date(),
          };
        }
        return conv;
      }));
    } finally {
      setIsTyping(false);
    }
  }, [activeConversationId, createNewChat]);

  // Initialize with a default conversation if none exist
  useState(() => {
    if (conversations.length === 0) {
      createNewChat();
    }
  });

  return {
    conversations,
    activeConversation,
    activeConversationId,
    isTyping,
    createNewChat,
    selectConversation,
    sendMessage,
  };
};