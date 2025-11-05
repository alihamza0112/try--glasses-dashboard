import React from 'react';
import Image from 'next/image';
import { Box, Typography, InputBase, Badge } from '@mui/material';
import { Search as SearchIcon } from '@mui/icons-material';

const ChatSidebar = ({ contacts, selectedContact, onSelectContact }) => {
  return (
    <Box
      sx={{
        width: 320,
        borderRight: '1px solid',
        borderColor: 'divider',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        bgcolor: 'background.paper'
      }}
    >
      <Box sx={{ p: 2, borderBottom: '1px solid', borderColor: 'divider' }}>
        <Typography variant="h6" sx={{ mb: 2 }}>Messages</Typography>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            bgcolor: 'grey.100',
            borderRadius: 2,
            p: 1
          }}
        >
          <SearchIcon sx={{ color: 'text.secondary', mr: 1 }} />
          <InputBase
            placeholder="Search messages..."
            sx={{ flex: 1 }}
          />
        </Box>
      </Box>

      <Box sx={{ flex: 1, overflowY: 'auto' }}>
        {contacts.map((contact) => (
          <Box
            key={contact.id}
            onClick={() => onSelectContact(contact)}
            sx={{
              p: 2,
              display: 'flex',
              alignItems: 'center',
              cursor: 'pointer',
              borderBottom: '1px solid',
              borderColor: 'divider',
              bgcolor: selectedContact?.id === contact.id ? 'action.selected' : 'transparent',
              '&:hover': {
                bgcolor: 'action.hover'
              }
            }}
          >
            <Box sx={{ position: 'relative', width: 48, height: 48, mr: 2 }}>
              <Image
                src={contact.avatar}
                alt={contact.name}
                fill
                style={{ borderRadius: '50%', objectFit: 'cover' }}
              />
              {contact.status === 'Active' && (
                <Badge
                  sx={{
                    position: 'absolute',
                    bottom: 2,
                    right: 2,
                    width: 12,
                    height: 12,
                    bgcolor: 'success.main',
                    borderRadius: '50%',
                    border: '2px solid white'
                  }}
                />
              )}
            </Box>
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5 }}>
                <Typography variant="subtitle2" noWrap>{contact.name}</Typography>
                <Typography variant="caption" color="text.secondary">
                  {contact.time}
                </Typography>
              </Box>
              <Typography
                variant="body2"
                color="text.secondary"
                sx={{
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap'
                }}
              >
                {contact.lastMessage}
              </Typography>
            </Box>
          </Box>
        ))}
      </Box>
    </Box>
  );
};

export default ChatSidebar; 