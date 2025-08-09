import { Message, Conversation } from '../types/chat';

export const generateId = (): string => {
  return Math.random().toString(36).substring(2) + Date.now().toString(36);
};

export const createMessage = (content: string, isBot: boolean): Message => {
  return {
    id: generateId(),
    content,
    isBot,
    timestamp: new Date(),
  };
};

export const createConversation = (title: string): Conversation => {
  return {
    id: generateId(),
    title,
    messages: [],
    lastMessageTime: new Date(),
  };
};

export const generateConversationTitle = (firstMessage: string): string => {
  const maxLength = 50;
  if (firstMessage.length <= maxLength) {
    return firstMessage;
  }
  return firstMessage.substring(0, maxLength - 3) + '...';
};

// Simulate AI responses
const aiResponses = [
  "That's an interesting question! Let me help you with that.",
  "I understand what you're asking. Here's my perspective on this topic.",
  "Great point! I'd be happy to elaborate on this subject.",
  "That's a thoughtful question. Let me break this down for you.",
  "I can definitely help you with that. Here's what I think:",
  "Thanks for asking! This is actually a fascinating topic to explore.",
  "I appreciate your question. Let me provide you with a comprehensive answer.",
  "That's a great way to think about it. Here's my analysis:",
];

export const generateAIResponse = (userMessage: string): Promise<string> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const randomResponse = aiResponses[Math.floor(Math.random() * aiResponses.length)];
      const contextualResponse = `${randomResponse}\n\nRegarding "${userMessage.substring(0, 30)}${userMessage.length > 30 ? '...' : ''}", I think this relates to several important concepts. While I can't provide real-time information, I can offer insights based on my training data and help you think through this topic systematically.`;
      resolve(contextualResponse);
    }, 1000 + Math.random() * 2000); // Random delay between 1-3 seconds
  });
};