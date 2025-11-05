import React from 'react';
import { Box, Typography } from '@mui/material';

const WebhooksSettings = () => {
  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" sx={{ mb: 3 }}>
        Webhook Settings
      </Typography>
      <Typography variant="body1">
        Configure your webhook endpoints and notifications
      </Typography>
    </Box>
  );
};

export default WebhooksSettings; 