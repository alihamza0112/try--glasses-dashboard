import React from 'react';
import { Box, Typography } from '@mui/material';

const VoiceClonerSettings = () => {
  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" sx={{ mb: 3 }}>
        Voice Cloner Settings
      </Typography>
      <Typography variant="body1">
        Configure your voice cloning preferences and models
      </Typography>
    </Box>
  );
};

export default VoiceClonerSettings; 