import React from 'react';
import { Box, Typography } from '@mui/material';

const AccountsSettings = () => {
  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" sx={{ mb: 3 }}>
        Account Settings
      </Typography>
      <Typography variant="body1">
        Manage your account settings and preferences
      </Typography>
    </Box>
  );
};

export default AccountsSettings; 