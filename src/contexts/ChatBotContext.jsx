// contexts/ChatBotContext.jsx
import { createContext, useContext, useState } from 'react';

const ChatBotContext = createContext();

export const useChatBot = () => {
  const context = useContext(ChatBotContext);
  if (!context) {
    throw new Error('useChatBot must be used within a ChatBotProvider');
  }
  return context;
};

export const ChatBotProvider = ({ children }) => {
  const [isChatOpen, setIsChatOpen] = useState(false);

  const value = {
    isChatOpen,
    setIsChatOpen
  };

  return (
    <ChatBotContext.Provider value={value}>
      {children}
    </ChatBotContext.Provider>
  );
};