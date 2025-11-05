import React from 'react';
import { Box, Typography, TextField, InputAdornment } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';

const TaskHeader = () => {
  return (
    <Box sx={{ 
      display: 'flex', 
      justifyContent: 'space-between', 
      alignItems: 'center',
      px: 3,
      py: 2,
      borderBottom: '1px solid #E2E8F0'
    }}>
      <Typography variant="h5" sx={{ fontSize: '1.25rem', fontWeight: 600 }}>
        View Details
      </Typography>
      
      <TextField
        placeholder="Search something.."
        size="small"
        sx={{
          width: 240,
          '& .MuiOutlinedInput-root': {
            borderRadius: 2,
            bgcolor: '#F8F9FA',
            '& fieldset': {
              borderColor: 'transparent',
            },
            '&:hover fieldset': {
              borderColor: 'transparent',
            },
            '&.Mui-focused fieldset': {
              borderColor: 'primary.main',
            },
          },
          '& .MuiOutlinedInput-input': {
            py: 1,
            px: 1.5,
            fontSize: '0.875rem',
          }
        }}
        InputProps={{
          startAdornment: (
            <InputAdornment position="start">
              <SearchIcon sx={{ color: 'text.secondary', fontSize: '1.25rem' }} />
            </InputAdornment>
          ),
        }}
      />
    </Box>
  );
};

export default TaskHeader; 