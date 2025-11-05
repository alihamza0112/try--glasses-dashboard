import React from 'react';
import { Box, Typography, IconButton, Card, CardContent, Checkbox, Avatar, AvatarGroup } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import AddIcon from '@mui/icons-material/Add';

const KanbanColumn = ({ title, tasks, onAddNew }) => {
  return (
    <Box sx={{ 
      width: '100%', 
      minWidth: 300,
      maxWidth: 330,
      bgcolor: '#fff',
      borderRadius: 1.5,
      mr: 2.5,
      height: 'fit-content',
      boxShadow: '0px 2px 6px rgba(0, 0, 0, 0.05)',
    }}>
      <Box sx={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center',
        p: 2,
        pb: 1.5
      }}>
        <Typography sx={{ fontSize: '0.95rem', fontWeight: 600, color: '#2D3748' }}>
          {title}
        </Typography>
        <IconButton size="small" sx={{ color: '#718096' }}>
          <MoreVertIcon fontSize="small" />
        </IconButton>
      </Box>

      <Box sx={{ 
        px: 2,
        pb: 2,
      }}>
        {tasks.map((task, index) => (
          <Card key={index} sx={{ 
            mb: 2,
            boxShadow: 'none',
            border: '1px solid #E2E8F0',
            borderRadius: 1,
            '&:hover': { 
              boxShadow: '0px 2px 4px rgba(0, 0, 0, 0.05)',
              borderColor: '#CBD5E0'
            }
          }}>
            <CardContent sx={{ p: '12px !important' }}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1.5, alignItems: 'flex-start' }}>
                <Typography variant="caption" 
                  sx={{ 
                    bgcolor: task.priority === 'High' ? '#FEE2E2' : 
                           task.priority === 'Medium' ? '#FEF3C7' : '#DCFCE7',
                    color: task.priority === 'High' ? '#DC2626' :
                           task.priority === 'Medium' ? '#D97706' : '#16A34A',
                    px: 1.5,
                    py: 0.25,
                    borderRadius: 1,
                    fontSize: '0.7rem',
                    fontWeight: 500,
                    lineHeight: 1.5
                  }}
                >
                  {task.priority}
                </Typography>
                <Checkbox 
                  size="small" 
                  sx={{ 
                    mt: -0.5, 
                    mr: -1,
                    color: '#CBD5E0',
                    '&.Mui-checked': {
                      color: '#6366F1',
                    }
                  }} 
                />
              </Box>

              <Typography sx={{ 
                fontSize: '0.85rem', 
                fontWeight: 600, 
                mb: 1,
                color: '#1A202C',
                lineHeight: 1.2
              }}>
                {task.title}
              </Typography>

              <Typography sx={{ 
                fontSize: '0.8rem',
                color: '#718096',
                mb: 1.5,
                display: '-webkit-box',
                WebkitLineClamp: 2,
                WebkitBoxOrient: 'vertical',
                overflow: 'hidden',
                lineHeight: 1.3
              }}>
                {task.description}
              </Typography>

              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <CalendarTodayIcon sx={{ fontSize: '0.85rem', color: '#718096', mr: 0.5 }} />
                  <Typography sx={{ fontSize: '0.75rem', color: '#718096' }}>
                    {task.date}
                  </Typography>
                </Box>
                <AvatarGroup 
                  max={3} 
                  sx={{
                    '& .MuiAvatar-root': { 
                      width: 22, 
                      height: 22, 
                      fontSize: '0.7rem',
                      border: '2px solid #fff'
                    }
                  }}
                >
                  {task.assignees.map((assignee, idx) => (
                    <Avatar key={idx} src={assignee.avatar} alt={assignee.name} />
                  ))}
                </AvatarGroup>
              </Box>
            </CardContent>
          </Card>
        ))}
      </Box>

      <Box sx={{ px: 2, pb: 2 }}>
        <Box 
          sx={{ 
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            py: 1.25,
            border: '1px dashed #CBD5E0',
            borderRadius: 1,
            cursor: 'pointer',
            bgcolor: '#2196F3',
            color: '#fff',
            '&:hover': { 
              bgcolor: '#1976D2',
            }
          }}
          onClick={onAddNew}
        >
          <AddIcon sx={{ mr: 0.5, fontSize: '1rem' }} />
          <Typography sx={{ fontSize: '0.85rem', fontWeight: 500 }}>Add New</Typography>
        </Box>
      </Box>
    </Box>
  );
};

const KanbanBoard = () => {
  const columns = [
    {
      title: 'Upcoming',
      tasks: [
        {
          title: 'iOS App home page',
          description: 'To collaborate with users in a repository that belongs to your personal account',
          priority: 'High',
          date: '5/27/2025',
          assignees: [
            { name: 'User 1', avatar: '/avatars/1.jpg' },
            { name: 'User 2', avatar: '/avatars/2.jpg' },
            { name: 'User 3', avatar: '/avatars/3.jpg' }
          ]
        },
        {
          title: 'Topnav layout design',
          description: 'Navigation bars design best practices involve focusing on functionality.',
          priority: 'Low',
          date: '5/27/2025',
          assignees: [
            { name: 'User 1', avatar: '/avatars/1.jpg' },
            { name: 'User 2', avatar: '/avatars/2.jpg' }
          ]
        }
      ]
    },
    {
      title: 'In Progress',
      tasks: [
        {
          title: 'Brand Logo Design',
          description: 'Making your Content logo is easy with BrandCrowd Logo Maker.',
          priority: 'High',
          date: '5/27/2025',
          assignees: [
            { name: 'User 4', avatar: '/avatars/4.jpg' }
          ]
        },
        {
          title: 'Improve Animation Loader',
          description: 'A basic Kanban board is divided into three columns',
          priority: 'Medium',
          date: '5/27/2025',
          assignees: [
            { name: 'User 5', avatar: '/avatars/5.jpg' },
            { name: 'User 6', avatar: '/avatars/6.jpg' }
          ]
        }
      ]
    },
    {
      title: 'In Review',
      tasks: [
        {
          title: 'Usability Testing',
          description: 'Evaluating a product or service by testing it with representative users',
          priority: 'High',
          date: '5/27/2025',
          assignees: [
            { name: 'User 7', avatar: '/avatars/7.jpg' },
            { name: 'User 8', avatar: '/avatars/8.jpg' }
          ]
        },
        {
          title: 'Research',
          description: 'The process of identifying topics to make content about.',
          priority: 'Low',
          date: '5/27/2025',
          assignees: [
            { name: 'User 9', avatar: '/avatars/9.jpg' },
            { name: 'User 10', avatar: '/avatars/10.jpg' }
          ]
        }
      ]
    },
    {
      title: 'Completed',
      tasks: [
        {
          title: 'Wireframes',
          description: 'Evaluating a product by testing it with representative users',
          priority: 'High',
          date: '5/27/2025',
          assignees: [
            { name: 'User 11', avatar: '/avatars/11.jpg' }
          ]
        }
      ]
    }
  ];

  const handleAddNew = (columnTitle) => {
    console.log(`Adding new task to ${columnTitle}`);
  };

  return (
    <Box sx={{ 
      height: '100%',
      overflow: 'hidden',
      bgcolor: '#F7FAFC',
      position: 'relative'
    }}>
      <Box sx={{ 
        display: 'flex',
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        p: 3,
        overflowX: 'auto',
        overflowY: 'hidden',
        '&::-webkit-scrollbar': {
          height: '6px',
        },
        '&::-webkit-scrollbar-track': {
          background: '#EDF2F7',
          borderRadius: '4px',
        },
        '&::-webkit-scrollbar-thumb': {
          background: '#CBD5E0',
          borderRadius: '4px',
          '&:hover': {
            background: '#A0AEC0',
          },
        },
      }}>
        <Box sx={{ display: 'flex', minWidth: 'fit-content', height: 'fit-content' }}>
          {columns.map((column, index) => (
            <KanbanColumn
              key={index}
              title={column.title}
              tasks={column.tasks}
              onAddNew={() => handleAddNew(column.title)}
            />
          ))}
        </Box>
      </Box>
    </Box>
  );
};

export default KanbanBoard; 