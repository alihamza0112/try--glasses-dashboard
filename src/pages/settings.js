import React from 'react';
import { Box, Typography, Grid, Card, CardContent } from '@mui/material';
import { Settings as SettingsIcon, VoiceChat as VoiceIcon, Webhook as WebhookIcon, AccountCircle as AccountIcon } from '@mui/icons-material';
import Link from 'next/link';

const settingsMenu = [
  {
    title: 'Account Settings',
    description: 'Manage your account preferences and profile',
    icon: <AccountIcon sx={{ fontSize: 40, color: 'primary.main' }} />,
    path: '/settings/accounts'
  },
  {
    title: 'Voice Cloner',
    description: 'Configure voice cloning settings and models',
    icon: <VoiceIcon sx={{ fontSize: 40, color: 'primary.main' }} />,
    path: '/settings/voice-cloner'
  },
  {
    title: 'Webhooks',
    description: 'Set up and manage webhook integrations',
    icon: <WebhookIcon sx={{ fontSize: 40, color: 'primary.main' }} />,
    path: '/settings/webhooks'
  }
];

const Settings = () => {
  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" sx={{ mb: 4 }}>
        Settings
      </Typography>
      <Grid container spacing={3}>
        {settingsMenu.map((item) => (
          <Grid item xs={12} sm={6} md={4} key={item.title}>
            <Link href={item.path} style={{ textDecoration: 'none' }}>
              <Card 
                sx={{ 
                  height: '100%',
                  transition: 'transform 0.2s',
                  '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: 3
                  }
                }}
              >
                <CardContent>
                  <Box sx={{ mb: 2 }}>
                    {item.icon}
                  </Box>
                  <Typography variant="h6" sx={{ mb: 1 }}>
                    {item.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {item.description}
                  </Typography>
                </CardContent>
              </Card>
            </Link>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Settings; 