import React from 'react';
import { Box } from '@mui/material';
import TaskHeader from '../../components/TaskHeader';
import TaskDetails from '../../components/TaskDetails';
import Comments from '../../components/Comments';

const ViewDetailsPage = () => {
  return (
    <Box sx={{ 
      height: '100vh',
      display: 'flex', 
      flexDirection: 'column',
      bgcolor: '#fff'
    }}>
      <TaskHeader />
      <Box sx={{ 
        display: 'flex',
        flex: 1,
        overflow: 'hidden'
      }}>
        <TaskDetails />
        <Comments />
      </Box>
    </Box>
  );
};

export default ViewDetailsPage; 