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
  Typography
} from '@mui/material';

const sampleData = [
  { id: 1, name: 'John Doe', position: 'Software Engineer', office: 'London', age: 32 },
  { id: 2, name: 'Jane Smith', position: 'Product Manager', office: 'New York', age: 28 },
  { id: 3, name: 'Mike Johnson', position: 'UI Designer', office: 'Paris', age: 35 },
  { id: 4, name: 'Sarah Williams', position: 'Data Analyst', office: 'Tokyo', age: 27 },
  { id: 5, name: 'Tom Brown', position: 'Marketing Lead', office: 'Berlin', age: 41 },
];

const BasicTable = ({ data = sampleData }) => {
  return (
    <TableContainer component={Paper} sx={{ mb: 4, borderRadius: 2 }}>
      <Typography variant="h6" sx={{ p: 2, fontWeight: 'bold' }}>
        Basic Table
      </Typography>
      <Table>
        <TableHead>
          <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
            <TableCell>Name</TableCell>
            <TableCell>Position</TableCell>
            <TableCell>Office</TableCell>
            <TableCell>Age</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {data.map((row) => (
            <TableRow key={row.id} hover>
              <TableCell>{row.name}</TableCell>
              <TableCell>{row.position}</TableCell>
              <TableCell>{row.office}</TableCell>
              <TableCell>{row.age}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default BasicTable; 