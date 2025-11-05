import React from 'react';
import { Paper, Box, Typography, Button, List, ListItem, ListItemAvatar, Avatar, ListItemText } from '@mui/material';
import ExtensionIcon from '@mui/icons-material/Extension';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import EmailIcon from '@mui/icons-material/Email';

const steps = [
  {
    icon: <ExtensionIcon sx={{ color: '#4285F4' }} />,
    title: 'Install browser extension',
    desc: 'Save hours in your outbound with our powerful extension',
    action: <Button variant="outlined" size="small">Install extension</Button>,
  },
  {
    icon: <LinkedInIcon sx={{ color: '#0077B5' }} />,
    title: 'Connect your LinkedIn account',
    desc: 'Unlock Prosp most powerful features by connecting your account',
    action: <Button variant="outlined" size="small">Connect now</Button>,
  },
  {
    icon: <EmailIcon sx={{ color: '#F4B400' }} />,
    title: 'Create a campaign',
    desc: 'Import or find leads and create a sequence to book meetings',
    action: <Button variant="outlined" size="small">Create a campaign</Button>,
  },
];

const GetStartedBox = () => {
  return (
    <Paper elevation={1} sx={{ p: 3, borderRadius: 3, mb: 3 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
        <Box sx={{
          width: 40, height: 40, borderRadius: '50%', border: '2px solid #eee', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700, fontSize: 18, color: '#6C5CE7', mr: 2
        }}>
          0/3
        </Box>
        <Typography variant="h5" sx={{ fontWeight: 700, mr: 1 }}>
          Let's get started Ali
        </Typography>
        <span role="img" aria-label="wave" style={{ fontSize: 24 }}>👋</span>
      </Box>
      <Typography sx={{ color: 'text.secondary', mb: 2 }}>
        Follow these steps to get the most out of Prosp
      </Typography>
      <List>
        {steps.map((step, idx) => (
          <ListItem key={idx} sx={{ border: '1px solid #eee', borderRadius: 2, mb: 2, py: 2 }}
            secondaryAction={step.action}
          >
            <ListItemAvatar>
              <Avatar sx={{ bgcolor: '#F5F5F5', width: 40, height: 40 }}>
                {step.icon}
              </Avatar>
            </ListItemAvatar>
            <ListItemText
              primary={<Typography sx={{ fontWeight: 600 }}>{step.title}</Typography>}
              secondary={<Typography sx={{ color: 'text.secondary' }}>{step.desc}</Typography>}
            />
          </ListItem>
        ))}
      </List>
    </Paper>
  );
};

export default GetStartedBox; 