'use client';
import React, { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TablePagination,
  TableSortLabel,
  Checkbox,
  IconButton,
  Typography,
  Box,
  Button
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import ArrowBackIosNewIcon from '@mui/icons-material/ArrowBackIosNew';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';

const COLUMNS_PER_PAGE = 8;

const EnhancedTable = ({
  data = [],
  onEdit,
  onDelete,
  title = 'Enhanced Table with Pagination',
  columns: customColumns
}) => {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [columnPage, setColumnPage] = useState(0);

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  // Use columns prop if provided, otherwise fallback to dynamic columns
  const columns = customColumns && customColumns.length > 0
    ? customColumns
    : (data.length > 0 ? Object.keys(data[0]).map(key => ({ id: key, label: key })) : []);

  // Column pagination logic
  const totalColumnPages = Math.ceil(columns.length / COLUMNS_PER_PAGE);
  const startCol = columnPage * COLUMNS_PER_PAGE;
  const endCol = startCol + COLUMNS_PER_PAGE;
  const visibleColumns = columns.slice(startCol, endCol);

  // Ensure Prev/Next buttons work correctly
  const handlePrevColumns = () => {
    if (columnPage > 0) setColumnPage(columnPage - 1);
  };
  const handleNextColumns = () => {
    if (columnPage < totalColumnPages - 1) setColumnPage(columnPage + 1);
  };

  return (
    <TableContainer component={Paper} sx={{ mb: 4, borderRadius: 3, boxShadow: 3 }}>
      <Typography variant="h6" sx={{ p: 2, fontWeight: 'bold', color: '#6C5CE7', letterSpacing: 1 }}>
        {title}
      </Typography>
      <Box sx={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', px: 2, pb: 1, gap: 1 }}>
        <Button
          size="small"
          variant="contained"
          color="secondary"
          startIcon={<ArrowBackIosNewIcon />}
          onClick={handlePrevColumns}
          disabled={columnPage === 0}
          sx={{
            borderRadius: 3,
            fontWeight: 600,
            textTransform: 'none',
            background: columnPage === 0 ? '#d1c4e9' : 'linear-gradient(90deg, #6C5CE7 0%, #a29bfe 100%)',
            color: columnPage === 0 ? '#fff' : '#fff',
            boxShadow: columnPage === 0 ? 'none' : '0 2px 8px 0 rgba(108,92,231,0.15)',
            '&:hover': {
              background: 'linear-gradient(90deg, #a29bfe 0%, #6C5CE7 100%)',
            },
          }}
        >
          Prev Columns
        </Button>
        <Button
          size="small"
          variant="contained"
          color="secondary"
          endIcon={<ArrowForwardIosIcon />}
          onClick={handleNextColumns}
          disabled={columnPage === totalColumnPages - 1}
          sx={{
            borderRadius: 3,
            fontWeight: 600,
            textTransform: 'none',
            background: columnPage === totalColumnPages - 1 ? '#d1c4e9' : 'linear-gradient(90deg, #6C5CE7 0%, #a29bfe 100%)',
            color: columnPage === totalColumnPages - 1 ? '#fff' : '#fff',
            boxShadow: columnPage === totalColumnPages - 1 ? 'none' : '0 2px 8px 0 rgba(108,92,231,0.15)',
            '&:hover': {
              background: 'linear-gradient(90deg, #a29bfe 0%, #6C5CE7 100%)',
            },
          }}
        >
          Next Columns
        </Button>
      </Box>
      <Table>
        <TableHead>
          <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
            <TableCell padding="checkbox">
              <Checkbox color="primary" />
            </TableCell>
            {visibleColumns.map((col) => (
              <TableCell key={col.id} sx={{ fontWeight: 600, color: '#6C5CE7', fontSize: '1rem', letterSpacing: 0.5 }}>
                <TableSortLabel>{col.label}</TableSortLabel>
              </TableCell>
            ))}
            <TableCell sx={{ fontWeight: 600, color: '#6C5CE7', fontSize: '1rem', letterSpacing: 0.5 }}>Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {data.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage).map((row) => (
            <TableRow key={row.shopID || row.id} hover>
              <TableCell padding="checkbox">
                <Checkbox color="primary" />
              </TableCell>
              {visibleColumns.map((col) => (
                <TableCell key={col.id}>{row[col.id]}</TableCell>
              ))}
              <TableCell>
                {/*
                <IconButton 
                  size="small" 
                  color="primary" 
                  onClick={() => onEdit?.(row)}
                >
                  <EditIcon />
                </IconButton>
                <IconButton 
                  size="small" 
                  color="error"
                  onClick={() => onDelete?.(row)}
                >
                  <DeleteIcon />
                </IconButton>
                */}
                {row.Action}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
      <TablePagination
        rowsPerPageOptions={[5, 10, 25]}
        component="div"
        count={data.length}
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </TableContainer>
  );
};

export default EnhancedTable; 