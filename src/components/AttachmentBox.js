import React from 'react';
import { Box, Typography, IconButton } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import AttachFileIcon from '@mui/icons-material/AttachFile';

const AttachmentBox = () => {
  return (
    <Box sx={{
      bgcolor: '#fff',
      borderRadius: 2,
      boxShadow: '0 1px 2px rgba(16,30,54,0.04)',
      p: 2,
      mb: 3,
      border: '1px solid #F1F5F9',
      maxWidth: '100%',
    }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
        <Typography sx={{ fontWeight: 600, color: '#2D3748', fontSize: '1rem' }}>
          Attachments
        </Typography>
        <IconButton size="small">
          <MoreVertIcon fontSize="small" />
        </IconButton>
      </Box>
      <Box sx={{
        border: '1px dashed #CBD5E0',
        borderRadius: 2,
        p: 4,
        textAlign: 'center',
        bgcolor: '#fff',
        minHeight: 120,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        <AttachFileIcon sx={{ color: '#718096', transform: 'rotate(45deg)', mb: 1 }} />
        <Typography sx={{ color: '#2D3748', fontSize: '1rem' }}>
          Drop files here or click to upload.
        </Typography>
      </Box>
    </Box>
  );
};

export default AttachmentBox; 