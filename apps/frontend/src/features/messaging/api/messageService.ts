import { Message } from '../types/message';

// Mock data for now
let messages: Message[] = [];

export const messageService = {
  async getMessages(senderId: string, receiverId: string): Promise<Message[]> {
    console.log(`Fetching messages between ${senderId} and ${receiverId}`);
    // In a real application, this would be an API call
    return messages.filter(
      (msg) =>
        (msg.senderId === senderId && msg.receiverId === receiverId) ||
        (msg.senderId === receiverId && msg.receiverId === senderId)
    ).sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime());
  },

  async sendMessage(message: Omit<Message, 'id' | 'timestamp'>): Promise<Message> {
    console.log('Sending message:', message);
    const newMessage: Message = {
      ...message,
      id: `msg-${Date.now()}`,
      timestamp: new Date().toISOString(),
    };
    messages.push(newMessage);
    return newMessage;
  },
};
