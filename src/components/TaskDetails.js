import React from 'react';
import { 
  Box, 
  Typography, 
  Avatar, 
  Checkbox,
  IconButton,
  Chip
} from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import AttachmentBox from './AttachmentBox';

// Task Header Component
const TaskHeader = ({ title, priority }) => (
  <>
    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
      <Typography sx={{ 
        fontSize: '1.25rem',
        fontWeight: 600,
        color: '#1A202C'
      }}>
        {title}
      </Typography>
      <IconButton>
        <MoreVertIcon />
      </IconButton>
    </Box>

    <Box sx={{ 
      display: 'inline-flex',
      px: 1.5,
      py: 0.5,
      bgcolor: '#FEE2E2',
      color: '#DC2626',
      borderRadius: 1,
      fontSize: '0.75rem',
      fontWeight: 500,
      mb: 3
    }}>
      {priority}
    </Box>
  </>
);

// Task Info Component
const TaskInfo = ({ taskId, assignee, dueDate }) => (
  <Box sx={{ mb: 3 }}>
    <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, flex: 1 }}>
        <Typography sx={{ color: '#718096', fontSize: '0.875rem' }}>
          Task ID
        </Typography>
        <Typography sx={{ color: '#2D3748', fontSize: '0.875rem', fontWeight: 500 }}>
          {taskId}
        </Typography>
      </Box>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flex: 1 }}>
        <Typography sx={{ color: '#718096', fontSize: '0.875rem' }}>
          Assign to
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Avatar sx={{ width: 24, height: 24 }} />
          <Typography sx={{ color: '#2D3748', fontSize: '0.875rem', fontWeight: 500 }}>
            {assignee}
          </Typography>
        </Box>
      </Box>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flex: 1 }}>
        <Typography sx={{ color: '#718096', fontSize: '0.875rem' }}>
          Due Date
        </Typography>
        <Typography sx={{ color: '#2D3748', fontSize: '0.875rem', fontWeight: 500 }}>
          {dueDate}
        </Typography>
      </Box>
    </Box>
  </Box>
);

// Task Overview Component
const TaskOverview = ({ overview }) => (
  <Box sx={{ mb: 4 }}>
    <Typography sx={{ fontSize: '0.875rem', fontWeight: 600, color: '#2D3748', mb: 1 }}>
      Overview:
    </Typography>
    <Typography sx={{ fontSize: '0.875rem', color: '#718096', lineHeight: 1.6 }}>
      {overview}
    </Typography>
  </Box>
);

// Task Tags Component
const TaskTags = ({ tags }) => (
  <Box sx={{ mb: 4 }}>
    <Typography sx={{ fontSize: '0.875rem', fontWeight: 600, color: '#2D3748', mb: 1 }}>
      Tags :
    </Typography>
    <Box sx={{ display: 'flex', gap: 1 }}>
      {tags.map((tag) => (
        <Chip 
          key={tag}
          label={tag}
          size="small"
          sx={{ 
            bgcolor: '#EBF8FF',
            color: '#4299E1',
            fontSize: '0.75rem',
            height: 24
          }}
        />
      ))}
    </Box>
  </Box>
);

// Task Checklist Component
const TaskChecklist = ({ tasks }) => (
  <Box sx={{ mb: 4 }}>
    <Typography sx={{ fontSize: '0.875rem', fontWeight: 600, color: '#2D3748', mb: 2 }}>
      Checklists/Sub-tasks
    </Typography>
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
      {tasks.map((task) => (
        <Box key={task} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Checkbox size="small" />
          <Typography sx={{ fontSize: '0.875rem', color: '#4A5568' }}>
            {task}
          </Typography>
        </Box>
      ))}
    </Box>
  </Box>
);

// Main TaskDetails Component
const TaskDetails = () => {
  const taskData = {
    title: "Adminto Admin Dashboard Re-design",
    priority: "Urgent",
    taskId: "#MN2048",
    assignee: "Darnell McCormick",
    dueDate: "Today 10 AM",
    overview: "We've completely redesigned and enhanced our admin dashboard to provide a more intuitive, efficient, and user-friendly experience. With a modern interface, improved navigation, and responsive design, the new dashboard offers a seamless experience across all devices, ensuring smoother workflows and enhanced functionality for all users",
    tags: ['Photoshop', 'Html', 'Css', 'Bootstrap'],
    tasks: [
      'Find out the old contract documents',
      'Organize meeting sales associates to understand need in detail',
      'Make sure to cover every small details'
    ]
  };

  return (
    <Box sx={{ flex: 1, p: 3 }}>
      <TaskHeader title={taskData.title} priority={taskData.priority} />
      <TaskInfo 
        taskId={taskData.taskId}
        assignee={taskData.assignee}
        dueDate={taskData.dueDate}
      />
      <TaskOverview overview={taskData.overview} />
      <TaskTags tags={taskData.tags} />
      <TaskChecklist tasks={taskData.tasks} />
      <AttachmentBox />
    </Box>
  );
};

export default TaskDetails; 