import React, { useState, useRef } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Box, Drawer, List, ListItem, ListItemIcon, ListItemText, Divider } from '@mui/material';
import {
  Apps as DashboardIcon,
  Person as ContactsIcon,
  Settings as SettingsIcon,
  MenuBook as TutorialsIcon,
  AttachMoney as AffiliateIcon,
  Code as APIIcon,
  Group as CommunityIcon,
  Chat as ChatIcon,
  ShoppingCart as ShopIcon,
  Help as SupportIcon,
} from '@mui/icons-material';
import TasksButton from './TasksButton';

const topItems = [
  { name: 'Dashboard', icon: <DashboardIcon />, path: '/', desc: 'Main dashboard overview' },
  { name: 'Chat', icon: <ChatIcon />, path: '/chat', desc: 'Chat with your contacts' },
  { name: 'Tasks', component: TasksButton, desc: 'Manage your tasks' },
  { name: 'Contacts', icon: <ContactsIcon />, path: '/contacts', desc: 'View and manage contacts' },
  { name: 'Shop', icon: <ShopIcon />, path: '/shop', desc: 'Browse and purchase products' },
  { name: 'WordPress Shops', icon: <ShopIcon />, path: '/wordpress-shops', desc: 'Browse WordPress shops' },
  { name: 'Shopify Shops', icon: <ShopIcon />, path: '/shopify-shops', desc: 'Browse Shopify shops' },
  { name: 'Support', icon: <SupportIcon />, path: '/support', desc: 'Get help and support' },
  { name: 'Settings', icon: <SettingsIcon />, path: '/settings', desc: 'Application settings' },
];

const bottomItems = [
  { name: 'Tutorials', icon: <TutorialsIcon />, path: '/tutorials', desc: 'Learn how to use the app' },
  { name: 'Affiliate', icon: <AffiliateIcon />, path: '/affiliate', desc: 'Affiliate program' },
  { name: 'API', icon: <APIIcon />, path: '/api', desc: 'API documentation' },
  { name: 'Community', icon: <CommunityIcon />, path: '/community', desc: 'Join the community' },
];

const allItems = [...topItems, ...bottomItems];

const Sidebar = () => {
  const router = useRouter();
  const [collapsed, setCollapsed] = useState(false);
  const [selected, setSelected] = useState(null);
  const clickTimeRef = useRef(null);
  const clickTimeoutRef = useRef(null);

  const isActive = (path) => router.pathname === path;

  const handleItemClick = (item, idx, e) => {
    e.preventDefault();
    const currentTime = new Date().getTime();
    
    if (clickTimeRef.current && (currentTime - clickTimeRef.current) < 300) {
      // Double click detected
      if (collapsed && selected === idx) {
        setSelected(null);
        setCollapsed(false);
      } else {
        setCollapsed(true);
        setSelected(idx);
      }
      clearTimeout(clickTimeoutRef.current);
      clickTimeRef.current = null;
      router.push(item.path);
    } else {
      // Single click - ONLY navigate
      clickTimeRef.current = currentTime;
      clickTimeoutRef.current = setTimeout(() => {
        router.push(item.path);
        clickTimeRef.current = null;
      }, 300);
    }
  };

  return (
    <Box sx={{ display: 'flex' }}>
      <Drawer
        variant="permanent"
        sx={{
          width: collapsed ? 72 : 250,
          flexShrink: 0,
          '& .MuiDrawer-paper': {
            width: collapsed ? 72 : 250,
            boxSizing: 'border-box',
            background: '#fff',
            borderRight: '1px solid rgba(0, 0, 0, 0.12)',
            overflowX: 'hidden',
            overflowY: 'hidden',
            transition: 'width 0.2s',
            mt: '64px',
            height: 'calc(100% - 64px)',
            display: 'flex',
            flexDirection: 'column',
          },
        }}
      >
        <Box sx={{ 
          display: 'flex', 
          flexDirection: 'column', 
          height: '100%',
          justifyContent: 'space-between',
          py: 1.5,
          overflowY: 'auto',
          '&::-webkit-scrollbar': {
            width: '0px',
          },
        }}>
          <List>
            {topItems.map((item, idx) => {
              if (item.component) {
                const Component = item.component;
                return (
                  <Box key={item.name} sx={{ mb: 0.5 }}>
                    <Component
                      onClick={(option) => {
                        if (option === 'kanban') {
                          router.push('/tasks/kanban');
                        } else if (option === 'view-details') {
                          router.push('/tasks/details');
                        }
                      }}
                    />
                  </Box>
                );
              }
              return (
                <Link href={item.path} key={item.name} passHref legacyBehavior>
                  <ListItem
                    button
                    component="a"
                    onClick={(e) => handleItemClick(item, idx, e)}
                    sx={{
                      minHeight: 48,
                      mb: 0.5,
                      px: 2,
                      bgcolor: isActive(item.path) ? '#6C5CE7' : 'transparent',
                      color: isActive(item.path) ? '#fff' : '#637381',
                      justifyContent: collapsed ? 'center' : 'flex-start',
                      '&:hover': {
                        bgcolor: isActive(item.path) ? '#6C5CE7' : 'rgba(108,92,231,0.08)',
                      },
                      '& .MuiListItemIcon-root': {
                        minWidth: collapsed ? 36 : 40,
                        color: isActive(item.path) ? '#fff' : '#637381',
                      },
                    }}
                  >
                    <ListItemIcon>
                      {item.icon}
                    </ListItemIcon>
                    {!collapsed && (
                      <ListItemText 
                        primary={item.name} 
                        primaryTypographyProps={{ 
                          fontSize: '0.9375rem',
                          fontWeight: 500,
                        }} 
                      />
                    )}
                  </ListItem>
                </Link>
              );
            })}
          </List>
          
          <Box>
            <Divider sx={{ my: 2, borderColor: 'rgba(0, 0, 0, 0.12)' }} />
            <List>
              {bottomItems.map((item, idx) => (
                <Link href={item.path} key={item.name} passHref legacyBehavior>
                  <ListItem
                    button
                    component="a"
                    onClick={(e) => handleItemClick(item, idx + topItems.length, e)}
                    sx={{
                      minHeight: 48,
                      mb: 0.5,
                      px: 2,
                      bgcolor: isActive(item.path) ? '#6C5CE7' : 'transparent',
                      color: isActive(item.path) ? '#fff' : '#637381',
                      justifyContent: collapsed ? 'center' : 'flex-start',
                      '&:hover': {
                        bgcolor: isActive(item.path) ? '#6C5CE7' : 'rgba(108,92,231,0.08)',
                      },
                      '& .MuiListItemIcon-root': {
                        minWidth: collapsed ? 36 : 40,
                        color: isActive(item.path) ? '#fff' : '#637381',
                      },
                    }}
                  >
                    <ListItemIcon>
                      {item.icon}
                    </ListItemIcon>
                    {!collapsed && (
                      <ListItemText 
                        primary={item.name} 
                        primaryTypographyProps={{ 
                          fontSize: '0.9375rem',
                          fontWeight: 500,
                        }} 
                      />
                    )}
                  </ListItem>
                </Link>
              ))}
            </List>
          </Box>
        </Box>
      </Drawer>

      {/* Mini Sidebar - Shows only on double click */}
      {collapsed && selected !== null && (
        <Drawer
          variant="permanent"
          anchor="left"
          sx={{
            width: 250,
            flexShrink: 0,
            '& .MuiDrawer-paper': {
              width: 250,
              marginLeft: '72px',
              boxSizing: 'border-box',
              background: '#fff',
              borderRight: '1px solid rgba(0, 0, 0, 0.12)',
              transition: 'margin 0.2s',
              mt: '64px',
              height: 'calc(100% - 64px)',
              display: 'flex',
              flexDirection: 'column',
            },
          }}
        >
          <Box sx={{ p: 2 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
              <Box sx={{ color: '#6C5CE7', mr: 1.5, '& svg': { fontSize: '1.25rem' } }}>
                {allItems[selected].icon}
              </Box>
              <ListItemText 
                primary={allItems[selected].name}
                primaryTypographyProps={{ 
                  fontSize: '0.9375rem',
                  fontWeight: 500,
                  color: '#637381'
                }}
              />
            </Box>
            <Box sx={{ pl: 4.5 }}>
              <ListItemText 
                secondary={allItems[selected].desc}
                secondaryTypographyProps={{ 
                  fontSize: '0.875rem',
                  color: '#637381'
                }}
              />
            </Box>
          </Box>
        </Drawer>
      )}
    </Box>
  );
};

export default Sidebar; 