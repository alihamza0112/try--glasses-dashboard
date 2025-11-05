import { useState } from 'react';
import Head from 'next/head';
import { Box } from '@mui/material';
import ChatMessage from '@/components/chat/ChatMessage';
import ChatSidebar from '@/components/chat/ChatSidebar';
import ChatHeader from '@/components/chat/ChatHeader';
import ChatInput from '@/components/chat/ChatInput';

const initialContacts = [
  {
    id: 1,
    name: 'James Zavel',
    avatar: '/avatars/james.png',
    status: 'Active',
    lastMessage: 'Hey! a reminder for tomorrow...',
    time: '09:43 AM',
    messages: [
      {
        id: 1,
        content: 'Hey! a reminder for tomorrow...',
        time: '09:43 AM',
        sender: 'James Zavel',
        avatar: '/avatars/james.png'
      }
    ]
  },
  {
    id: 2,
    name: 'Brandon Smith',
    avatar: '/avatars/brandon.png',
    status: 'Active',
    lastMessage: 'How are you today?',
    time: '10:04pm',
    messages: [
      {
        id: 1,
        content: 'How are you today?',
        time: '10:04pm',
        sender: 'Brandon Smith',
        avatar: '/avatars/brandon.png'
      }
    ]
  }
];

const Chat = () => {
  const [contacts, setContacts] = useState(initialContacts);
  const [selectedContact, setSelectedContact] = useState(null);
  const [messageInput, setMessageInput] = useState('');

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!messageInput.trim() || !selectedContact) return;

    const newMessage = {
      id: Date.now(),
      content: messageInput,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      sender: 'You',
      isOwn: true
    };

    const updatedContacts = contacts.map(contact => {
      if (contact.id === selectedContact.id) {
        return {
          ...contact,
          messages: [...contact.messages, newMessage],
          lastMessage: messageInput,
          time: newMessage.time
        };
      }
      return contact;
    });

    setContacts(updatedContacts);
    setSelectedContact(updatedContacts.find(c => c.id === selectedContact.id));
    setMessageInput('');
  };

  return (
    <>
      <Head>
        <title>Chat - Admin Dashboard</title>
      </Head>
      <Box
        sx={{
          height: 'calc(100vh - 64px)',
          display: 'flex',
          bgcolor: 'background.default'
        }}
      >
        <ChatSidebar
          contacts={contacts}
          selectedContact={selectedContact}
          onSelectContact={setSelectedContact}
        />
        
        <Box
          sx={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            bgcolor: 'background.paper'
          }}
        >
          {selectedContact ? (
            <>
              <ChatHeader contact={selectedContact} />

              <Box
                sx={{
                  flex: 1,
                  overflowY: 'auto',
                  p: 2,
                  bgcolor: 'grey.50'
                }}
              >
                {selectedContact.messages.map((message) => (
                  <ChatMessage
                    key={message.id}
                    message={message}
                    isOwn={message.isOwn}
                  />
                ))}
              </Box>

              <ChatInput
                value={messageInput}
                onChange={setMessageInput}
                onSubmit={handleSendMessage}
              />
            </>
          ) : (
            <Box
              sx={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}
            >
              <Box sx={{ textAlign: 'center', color: 'text.secondary' }}>
                Select a contact to start chatting
              </Box>
            </Box>
          )}
        </Box>
      </Box>
    </>
  );
};

export default Chat; 