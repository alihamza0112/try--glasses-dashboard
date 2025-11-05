import React from 'react';
import { Box, Typography, TextField, InputAdornment } from '@mui/material';
import SearchIcon from '@mui/icons-material/Search';
import KanbanBoard from '../../components/kanban/KanbanBoard';

const KanbanPage = () => {
  return (
    <Box sx={{ 
      height: '100vh',
      display: 'flex', 
      flexDirection: 'column',
      overflow: 'hidden',
      bgcolor: '#fff'
    }}>
      {/* Header */}
      <Box sx={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        px: 3,
        py: 2,
        borderBottom: '1px solid #E0E0E0',
        bgcolor: '#fff'
      }}>
        <Typography variant="h5" sx={{ fontSize: '1.25rem', fontWeight: 600 }}>
          Kanban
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

      {/* Kanban Board */}
      <Box sx={{ 
        flexGrow: 1, 
        overflow: 'hidden',
      }}>
        <KanbanBoard />
      </Box>
    </Box>
  );
};

export default KanbanPage; 