import React, { useState, useRef, useEffect } from 'react';
import { Box, Typography, TextField, Button, Chip } from '@mui/material';

function formatDate(createdAt) {
  if (!createdAt) return '';
  
  try {
    // Handle Firebase Timestamp object with toDate method
    if (createdAt.toDate && typeof createdAt.toDate === 'function') {
      return createdAt.toDate().toLocaleString();
    }
    
    // Handle Firestore Timestamp with seconds
    if (createdAt.seconds) {
      return new Date(createdAt.seconds * 1000).toLocaleString();
    }
    
    // Handle ISO string or JS Date
    const date = new Date(createdAt);
    if (isNaN(date.getTime())) return '';
    return date.toLocaleString();
  } catch (error) {
    console.error('Error formatting message date:', error);
    return '';
  }
}

const SupportTicketChat = ({ ticket, shop, onSendMessage, loading }) => {
  const [input, setInput] = useState('');
  const messagesEndRef = useRef(null);

  useEffect(() => {
    // Scroll to bottom when messages change
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [ticket.messages]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    onSendMessage(input);
    setInput('');
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Box sx={{ p: 2, borderBottom: '1px solid #eee', display: 'flex', alignItems: 'center', gap: 2 }}>
        <Typography variant="h6">{ticket.subject}</Typography>
        <Chip label={ticket.status} size="small" color={ticket.status === 'open' ? 'primary' : 'default'} />
        <Box sx={{ flex: 1 }} />
        <Typography variant="caption" color="text.secondary">{shop?.shopName}</Typography>
      </Box>
      <Box sx={{ flex: 1, overflowY: 'auto', p: 2, bgcolor: 'grey.50' }}>
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '200px' }}>
            <Typography variant="body2" color="text.secondary">Loading messages...</Typography>
          </Box>
        ) : ticket.messages && ticket.messages.length > 0 ? (
          ticket.messages.map((msg, idx) => (
            <Box key={msg.messageId || idx} sx={{ mb: 2, display: 'flex', flexDirection: msg.senderType === 'agent' ? 'row-reverse' : 'row', gap: 2 }}>
              <Box sx={{
                bgcolor: msg.senderType === 'agent' ? 'primary.main' : 'grey.200',
                color: msg.senderType === 'agent' ? 'white' : 'text.primary',
                borderRadius: 2,
                px: 2,
                py: 1,
                maxWidth: '70%',
                alignSelf: msg.senderType === 'agent' ? 'flex-end' : 'flex-start'
              }}>
                <Typography variant="body2">{msg.content}</Typography>
                <Typography variant="caption" sx={{ display: 'block', textAlign: 'right', mt: 0.5, color: msg.senderType === 'agent' ? 'rgba(255,255,255,0.8)' : 'text.secondary' }}>
                  {formatDate(msg.createdAt)}
                </Typography>
              </Box>
            </Box>
          ))
        ) : (
          <Typography color="text.secondary">No messages yet.</Typography>
        )}
        <div ref={messagesEndRef} />
      </Box>
      <Box component="form" onSubmit={handleSend} sx={{ p: 2, borderTop: '1px solid #eee', display: 'flex', gap: 2 }}>
        <TextField
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Type your message..."
          size="small"
          fullWidth
        />
        <Button type="submit" variant="contained" color="primary">Send</Button>
      </Box>
    </Box>
  );
};

export default SupportTicketChat; 