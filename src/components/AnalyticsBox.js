import React from 'react';
import { Paper, Box, Typography, Grid, Card, CardContent, MenuItem, Select } from '@mui/material';
import GroupAddIcon from '@mui/icons-material/GroupAdd';
import ChatBubbleIcon from '@mui/icons-material/ChatBubble';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import MarkEmailReadIcon from '@mui/icons-material/MarkEmailRead';
import ChartGallery from './ChartGallery';

const analytics = [
  {
    icon: <GroupAddIcon sx={{ color: '#6C5CE7', fontSize: 32 }} />, label: 'Connection requests', value: 0
  },
  {
    icon: <ChatBubbleIcon sx={{ color: '#6C5CE7', fontSize: 32 }} />, label: 'Messages', value: 0
  },
  {
    icon: <TrendingUpIcon sx={{ color: '#6C5CE7', fontSize: 32 }} />, label: 'Engagement', value: 0
  },
  {
    icon: <MarkEmailReadIcon sx={{ color: '#6C5CE7', fontSize: 32 }} />, label: 'LinkedIn InMail Sent', value: 0
  },
];

const AnalyticsBox = () => {
  return (
    <Paper elevation={0} sx={{ p: 3, borderRadius: 3, mb: 3, background: '#f7f7fa' }}>
      <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 2 }}>
        <Box>
          <Typography variant="h6" sx={{ fontWeight: 700, color: '#222' }}>Analytics</Typography>
          <Typography sx={{ color: 'text.secondary', fontSize: 15 }}>Monitor the results of your campaign</Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Select size="small" value={"This Week"} sx={{ bgcolor: '#fff', borderRadius: 2 }}>
            <MenuItem value={"This Week"}>This Week</MenuItem>
            <MenuItem value={"Last Week"}>Last Week</MenuItem>
          </Select>
          <Select size="small" value={"All campaigns"} sx={{ bgcolor: '#6C5CE7', color: '#fff', borderRadius: 2, '& .MuiSelect-icon': { color: '#fff' } }}>
            <MenuItem value={"All campaigns"}>All campaigns</MenuItem>
            <MenuItem value={"Campaign 1"}>Campaign 1</MenuItem>
          </Select>
        </Box>
      </Box>
      <Grid container spacing={2} sx={{ mb: 4 }}>
        {analytics.map((item, idx) => (
          <Grid item xs={12} sm={6} md={3} key={item.label}>
            <Card sx={{ border: '2px solid #e5e0fa', borderRadius: 3, boxShadow: 'none', p: 1 }}>
              <CardContent sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 1 }}>
                {item.icon}
                <Typography sx={{ color: '#6C5CE7', fontWeight: 600, fontSize: 15, mt: 1 }}>{item.label}</Typography>
                <Typography variant="h5" sx={{ fontWeight: 700 }}>{item.value}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
      <Box sx={{ mt: 4 }}>
        <ChartGallery />
      </Box>
    </Paper>
  );
};

export default AnalyticsBox; 