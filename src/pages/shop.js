import React, { useState } from 'react';
import EnhancedTable from '../components/tables/EnhancedTable';
import { shopsData } from '../data/shopsData.js';
import { Box, TextField, Badge, Chip } from '@mui/material';
import Link from 'next/link';
import SupportIcon from '@mui/icons-material/Support';
import MessageIcon from '@mui/icons-material/Message';

const shopTableData = shopsData.map(shop => {
  // Calculate ticket statistics
  const totalTickets = shop.tickets?.length || 0;
  const openTickets = shop.tickets?.filter(ticket => ticket.status === 'open').length || 0;
  const unreadMessages = shop.tickets?.reduce((total, ticket) => total + (ticket.unreadCount || 0), 0) || 0;

  return {
    shopID: shop.shopID,
    shopName: shop.shopName,
    shopURL: shop.shopURL,
    createdAt: shop.createdAt,
    updated: shop.updated,
    source: shop.source,
    status: shop.status,
    tickets: {
      total: totalTickets,
      open: openTickets,
      unread: unreadMessages
    }
  };
});

const Shop = () => {
  const [search, setSearch] = useState('');

  // Filter data based on search
  const filteredData = shopTableData.filter(row =>
    Object.values(row).some(val =>
      String(val).toLowerCase().includes(search.toLowerCase())
    )
  );

  // Add a Shop Detail button and ticket information to each row
  const dataWithButton = filteredData.map(row => ({
    ...row,
    Support: (
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <Badge badgeContent={row.tickets.unread} color="error">
          <SupportIcon sx={{ color: row.tickets.open > 0 ? '#6C5CE7' : '#999' }} />
        </Badge>
        <Chip 
          label={`${row.tickets.open} open`}
          size="small"
          color={row.tickets.open > 0 ? "primary" : "default"}
          sx={{ 
            bgcolor: row.tickets.open > 0 ? '#E5E0FA' : '#F5F5F5',
            color: row.tickets.open > 0 ? '#6C5CE7' : '#666'
          }}
        />
      </Box>
    ),
    Action: (
      <Link href={`/shop-detail/${row.shopID}`} passHref legacyBehavior>
        <button style={{
          padding: '4px 12px', 
          background: 'linear-gradient(90deg, #6C5CE7 0%, #a29bfe 100%)', 
          color: '#fff', 
          border: 'none', 
          borderRadius: 4, 
          cursor: 'pointer', 
          fontWeight: 600, 
          boxShadow: '0 2px 8px 0 rgba(108,92,231,0.15)'
        }}>
          Shop Detail
        </button>
      </Link>
    )
  }));

  return (
    <Box sx={{ p: 3 }}>
      <TextField
        label="Search shops..."
        variant="outlined"
        size="small"
        value={search}
        onChange={e => setSearch(e.target.value)}
        sx={{ mb: 2, width: 300 }}
      />
      <EnhancedTable 
        data={dataWithButton} 
        title="Shops Table with Pagination"
        columns={[
          { id: 'shopName', label: 'Shop Name' },
          { id: 'shopURL', label: 'Shop URL' },
          { id: 'source', label: 'Source' },
          { id: 'status', label: 'Status' },
          { id: 'Support', label: 'Support Tickets' },
         
        ]}
      />
    </Box>
  );
};

export default Shop; 