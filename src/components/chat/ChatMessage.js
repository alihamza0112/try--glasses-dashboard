import React from 'react';
import Image from 'next/image';
import { Box, Typography } from '@mui/material';

const ChatMessage = ({ message, isOwn }) => {
  return (
    <Box
      sx={{
        display: 'flex',
        flexDirection: isOwn ? 'row-reverse' : 'row',
        gap: 1,
        mb: 2,
        px: 1
      }}
    >
      {!isOwn && (
        <Box sx={{ position: 'relative', width: 40, height: 40 }}>
          <Image
            src={message.avatar}
            alt={message.sender}
            fill
            style={{ 
              borderRadius: '50%',
              objectFit: 'cover'
            }}
          />
        </Box>
      )}
      <Box
        sx={{
          maxWidth: '70%',
          bgcolor: isOwn ? 'primary.main' : 'grey.100',
          color: isOwn ? 'white' : 'text.primary',
          borderRadius: 3,
          p: 2,
          position: 'relative',
          ...(isOwn ? {
            borderTopRightRadius: 0,
          } : {
            borderTopLeftRadius: 0,
          })
        }}
      >
        {!isOwn && (
          <Typography 
            variant="subtitle2" 
            sx={{ 
              fontWeight: 600,
              mb: 0.5,
              color: 'text.secondary'
            }}
          >
            {message.sender}
          </Typography>
        )}
        <Typography variant="body1">
          {message.content}
        </Typography>
        <Typography 
          variant="caption" 
          sx={{ 
            display: 'block',
            textAlign: 'right',
            mt: 0.5,
            color: isOwn ? 'rgba(255,255,255,0.8)' : 'text.secondary'
          }}
        >
          {message.time}
        </Typography>
      </Box>
    </Box>
  );
};

export default ChatMessage; 