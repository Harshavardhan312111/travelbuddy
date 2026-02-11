
import React, { createContext, useContext, useState, useEffect } from 'react';
import { Message } from '../types';

interface ConversationSummary {
  buddyId: string;
  lastMessage: Message;
}

interface ChatContextType {
  messages: Message[];
  sendMessage: (receiverId: string, text: string) => void;
  getConversation: (buddyId: string) => Message[];
  getConversationsList: () => ConversationSummary[];
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

export const ChatProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [messages, setMessages] = useState<Message[]>(() => {
    const saved = localStorage.getItem('tb_messages');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('tb_messages', JSON.stringify(messages));
  }, [messages]);

  const sendMessage = (receiverId: string, text: string) => {
    const user = JSON.parse(localStorage.getItem('tb_user') || 'null');
    if (!user) return;

    const newMessage: Message = {
      id: Math.random().toString(36).substr(2, 9),
      senderId: user.id,
      receiverId,
      text,
      timestamp: new Date().toISOString(),
    };

    setMessages(prev => [...prev, newMessage]);
  };

  const getConversation = (buddyId: string) => {
    const user = JSON.parse(localStorage.getItem('tb_user') || 'null');
    if (!user) return [];
    
    return messages.filter(m => 
      (m.senderId === user.id && m.receiverId === buddyId) ||
      (m.senderId === buddyId && m.receiverId === user.id)
    ).sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
  };

  const getConversationsList = () => {
    const user = JSON.parse(localStorage.getItem('tb_user') || 'null');
    if (!user) return [];

    const userMessages = messages.filter(m => m.senderId === user.id || m.receiverId === user.id);
    const conversations: Record<string, Message> = {};

    userMessages.forEach(m => {
      const buddyId = m.senderId === user.id ? m.receiverId : m.senderId;
      if (!conversations[buddyId] || new Date(m.timestamp) > new Date(conversations[buddyId].timestamp)) {
        conversations[buddyId] = m;
      }
    });

    return Object.entries(conversations).map(([buddyId, lastMessage]) => ({
      buddyId,
      lastMessage
    })).sort((a, b) => new Date(b.lastMessage.timestamp).getTime() - new Date(a.lastMessage.timestamp).getTime());
  };

  return (
    <ChatContext.Provider value={{ messages, sendMessage, getConversation, getConversationsList }}>
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = () => {
  const context = useContext(ChatContext);
  if (!context) throw new Error('useChat must be used within ChatProvider');
  return context;
};
