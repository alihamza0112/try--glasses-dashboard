import React from 'react';
import { Box, Typography } from '@mui/material';
import BasicTable from '../components/tables/BasicTable';
import EnhancedTable from '../components/tables/EnhancedTable';
import StyledTable from '../components/tables/StyledTable';

export default function Contacts() {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" sx={{ mb: 4, fontWeight: 'bold', color: '#222' }}>
        Contacts Management
      </Typography>
      <BasicTable />
      <EnhancedTable />
      <StyledTable />
    </Box>
  );
} 