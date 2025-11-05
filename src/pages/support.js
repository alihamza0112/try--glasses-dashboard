import React from 'react';
import SupportChatPanel from '../components/support/SupportChatPanel';
import { Box, Typography } from '@mui/material';

const SupportPage = () => {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" sx={{ mb: 3, fontWeight: 700 }}>Support Center</Typography>
      <SupportChatPanel />
    </Box>
  );
};

export default SupportPage; 