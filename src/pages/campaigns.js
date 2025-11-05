import React from 'react';
import { Box, Typography } from '@mui/material';

const Campaigns = () => {
  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" sx={{ mb: 3 }}>
        Campaigns
      </Typography>
      <Typography variant="body1">
        Manage your marketing campaigns and track their performance
      </Typography>
    </Box>
  );
};

export default Campaigns; 