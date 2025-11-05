import React from 'react';
import { Box, Typography, Badge, Chip, CircularProgress } from '@mui/material';

// Function to format Firebase Timestamp to readable date
function formatTicketDate(createdAt) {
  if (!createdAt) return 'Unknown date';
  
  // Debug logging to see the actual format
  console.log('Formatting ticket date:', createdAt, typeof createdAt);
  
  try {
    // Handle Firebase Timestamp object
    if (createdAt.toDate && typeof createdAt.toDate === 'function') {
      console.log('Using toDate() method');
      return createdAt.toDate().toLocaleString();
    }
    
    // Handle Firestore Timestamp with seconds
    if (createdAt.seconds) {
      console.log('Using seconds property:', createdAt.seconds);
      return new Date(createdAt.seconds * 1000).toLocaleString();
    }
    
    // Handle _seconds property (sometimes Firestore uses this)
    if (createdAt._seconds) {
      console.log('Using _seconds property:', createdAt._seconds);
      return new Date(createdAt._seconds * 1000).toLocaleString();
    }
    
    // Handle ISO string or regular Date
    const date = new Date(createdAt);
    if (isNaN(date.getTime())) {
      console.log('Failed to parse date:', createdAt);
      return 'Invalid date';
    }
    
    console.log('Using new Date()');
    return date.toLocaleString();
  } catch (error) {
    console.error('Error formatting date:', error, createdAt);
    return 'Invalid date';
  }
}

const SupportTicketSidebar = ({ tickets, selectedTicketId, onSelectTicket, loading }) => {
  return (
    <Box sx={{ flex: 1, overflowY: 'auto' }}>
      {loading && (
        <Box sx={{ p: 3, display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          <CircularProgress size={24} />
          <Typography variant="body2" sx={{ ml: 2, color: 'text.secondary' }}>
            Loading tickets...
          </Typography>
        </Box>
      )}
      {!loading && tickets.length === 0 && (
        <Box sx={{ p: 3, color: 'text.secondary', textAlign: 'center' }}>
          No tickets for this shop.
        </Box>
      )}
      {!loading && tickets.map(ticket => (
        <Box
          key={ticket.ticketId}
          onClick={() => onSelectTicket(ticket.ticketId)}
          sx={{
            p: 2,
            borderBottom: '1px solid #eee',
            bgcolor: selectedTicketId === ticket.ticketId ? 'action.selected' : 
                     (ticket.unreadCount > 0 ? 'rgba(255, 152, 0, 0.08)' : 'transparent'),
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            gap: 2,
            transition: 'all 0.2s ease-in-out',
            borderLeft: selectedTicketId === ticket.ticketId ? '3px solid #6C5CE7' : 
                       (ticket.unreadCount > 0 ? '3px solid #ff9800' : '3px solid transparent'),
            position: 'relative',
            '&:hover': { 
              bgcolor: selectedTicketId === ticket.ticketId ? 'action.selected' : 'action.hover',
              transform: 'translateX(2px)'
            },
            // Add pulsing animation for unread messages
            ...(ticket.unreadCount > 0 && selectedTicketId !== ticket.ticketId && {
              animation: 'pulse 2s infinite',
              '@keyframes pulse': {
                '0%': { opacity: 1 },
                '50%': { opacity: 0.7 },
                '100%': { opacity: 1 }
              }
            })
          }}
        >
          <Badge badgeContent={ticket.unreadCount} color="error">
            <Chip label={ticket.status} size="small" color={ticket.status === 'open' ? 'primary' : 'default'} />
          </Badge>
          <Box sx={{ flex: 1 }}>
            <Typography variant="subtitle2" noWrap>{ticket.subject}</Typography>
            <Typography variant="caption" color="text.secondary">
              {formatTicketDate(ticket.createdAt)}
            </Typography>
          </Box>
        </Box>
      ))}
    </Box>
  );
};

export default SupportTicketSidebar; 