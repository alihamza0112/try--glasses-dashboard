import React from 'react';
import styles from '@/styles/Chat.module.css';

const ChatMessage = ({ message, isOwn }) => {
  return (
    <div className={`${styles.messageContainer} ${isOwn ? styles.ownMessage : ''}`}>
      {!isOwn && (
        <img 
          src={message.avatar} 
          alt={message.sender} 
          className={styles.messageAvatar}
        />
      )}
      <div className={`${styles.message} ${isOwn ? styles.ownMessageBubble : styles.otherMessageBubble}`}>
        {!isOwn && (
          <div className={styles.messageSender}>{message.sender}</div>
        )}
        <div className={styles.messageContent}>{message.content}</div>
        <div className={styles.messageTime}>{message.time}</div>
      </div>
    </div>
  );
};

export default ChatMessage; 