import React from 'react';
import { Message } from '../types/message';

interface MessageListProps {
  messages: Message[];
  currentUserId: string;
}

const MessageList: React.FC<MessageListProps> = ({ messages, currentUserId }) => {
  return (
    <div style={{ border: '1px solid #ccc', padding: '10px', height: '300px', overflowY: 'scroll' }}>
      {messages.length === 0 ? (
        <p>No messages yet.</p>
      ) : (
        messages.map((message) => (
          <div
            key={message.id}
            style={{
              textAlign: message.senderId === currentUserId ? 'right' : 'left',
              margin: '5px 0',
            }}
          >
            <div
              style={{
                background: message.senderId === currentUserId ? '#dcf8c6' : '#f1f0f0',
                padding: '8px',
                borderRadius: '8px',
                display: 'inline-block',
                maxWidth: '70%',
              }}
            >
              <p style={{ margin: '0' }}>{message.content}</p>
              <span style={{ fontSize: '0.7em', color: '#888' }}>
                {new Date(message.timestamp).toLocaleTimeString()}
              </span>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default MessageList;
