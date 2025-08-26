import React, { useState, useEffect } from 'react';
import { Message } from './types/message';
import { messageService } from './api/messageService';
import MessageList from './MessageList';
import MessageInput from './MessageInput';

const MessagingInterface: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);

  // Mock user IDs for demonstration
  const currentUserId = 'trainer123';
  const recipientId = 'student123'; // Example: trainer messaging a specific student

  useEffect(() => {
    fetchMessages();
    // In a real app, you might set up a polling or websocket connection here
    const interval = setInterval(fetchMessages, 5000); // Poll every 5 seconds for new messages
    return () => clearInterval(interval);
  }, [currentUserId, recipientId]);

  const fetchMessages = async () => {
    try {
      const fetchedMessages = await messageService.getMessages(currentUserId, recipientId);
      setMessages(fetchedMessages);
    } catch (error) {
      console.error('Error fetching messages:', error);
    }
  };

  const handleSendMessage = async (content: string) => {
    try {
      await messageService.sendMessage({
        senderId: currentUserId,
        receiverId: recipientId,
        content,
      });
      fetchMessages(); // Refresh messages after sending
    } catch (error) {
      console.error('Error sending message:', error);
    }
  };

  return (
    <div>
      <h1>Messaging Interface</h1>
      <p>Chatting with: {recipientId}</p>
      <MessageList messages={messages} currentUserId={currentUserId} />
      <MessageInput onSendMessage={handleSendMessage} />
    </div>
  );
};

export default MessagingInterface;
