'use client';
import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Box,
  Chip,
  Avatar,
  LinearProgress
} from '@mui/material';

// Sample data
const rows = [
  { id: 1, name: 'John Doe', position: 'Software Engineer', office: 'London', startDate: '2021/05/15', status: 'Active' },
  { id: 2, name: 'Jane Smith', position: 'Product Manager', office: 'New York', startDate: '2020/03/20', status: 'Active' },
  { id: 3, name: 'Mike Johnson', position: 'UI Designer', office: 'Paris', startDate: '2019/11/10', status: 'Inactive' },
  { id: 4, name: 'Sarah Williams', position: 'Data Analyst', office: 'Tokyo', startDate: '2022/01/05', status: 'Active' },
  { id: 5, name: 'Tom Brown', position: 'Marketing Lead', office: 'Berlin', startDate: '2018/08/25', status: 'Active' },
];

export default function StyledTable() {
  return (
    <TableContainer component={Paper} sx={{ mb: 4, borderRadius: 2 }}>
      <Typography variant="h6" sx={{ p: 2, fontWeight: 'bold' }}>Styled Table with Status</Typography>
      <Table>
        <TableHead>
          <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
            <TableCell>Employee</TableCell>
            <TableCell>Position</TableCell>
            <TableCell>Start Date</TableCell>
            <TableCell>Status</TableCell>
            <TableCell>Progress</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.id} hover>
              <TableCell>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                  <Avatar>{row.name[0]}</Avatar>
                  <Box>
                    <Typography variant="subtitle2">{row.name}</Typography>
                    <Typography variant="body2" color="text.secondary">{row.office}</Typography>
                  </Box>
                </Box>
              </TableCell>
              <TableCell>{row.position}</TableCell>
              <TableCell>{row.startDate}</TableCell>
              <TableCell>
                <Chip 
                  label={row.status} 
                  color={row.status === 'Active' ? 'success' : 'default'}
                  size="small"
                />
              </TableCell>
              <TableCell sx={{ width: '20%' }}>
                <LinearProgress 
                  variant="determinate" 
                  value={Math.random() * 100} 
                  sx={{ height: 8, borderRadius: 5 }}
                />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
} 