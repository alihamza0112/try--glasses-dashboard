import React from 'react';
import { AppBar, Toolbar, Box, Typography, Avatar } from '@mui/material';
import Logo from './Logo';

const Navbar = () => {
  return (
    <AppBar position="fixed" elevation={0} sx={{ background: '#fff', color: '#222', borderBottom: '1px solid #eee', zIndex: 1201 }}>
      <Toolbar sx={{ justifyContent: 'space-between', minHeight: 64, px: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Logo size={32} />
          <Typography variant="h6" sx={{ fontWeight: 700, color: '#6C5CE7', letterSpacing: 0.5, ml: 1 }}>
            Prosp
          </Typography>
        </Box>
        <Avatar sx={{ bgcolor: '#6C5CE7', width: 40, height: 40, fontWeight: 700 }}>A</Avatar>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar; 