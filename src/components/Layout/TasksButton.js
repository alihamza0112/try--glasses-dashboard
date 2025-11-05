import React, { useState } from 'react';
import { Box, Button, Menu, MenuItem, Typography } from '@mui/material';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import AssignmentIcon from '@mui/icons-material/Assignment';

const TasksButton = ({ onClick }) => {
  const [anchorEl, setAnchorEl] = useState(null);
  const open = Boolean(anchorEl);

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleOptionClick = (option) => {
    if (onClick) {
      onClick(option);
    }
    handleClose();
  };

  return (
    <Box>
      <Button
        id="tasks-button"
        aria-controls={open ? 'tasks-menu' : undefined}
        aria-haspopup="true"
        aria-expanded={open ? 'true' : undefined}
        onClick={handleClick}
        sx={{
          color: 'text.primary',
          display: 'flex',
          alignItems: 'center',
          width: '100%',
          justifyContent: 'flex-start',
          padding: '8px 16px',
          '&:hover': {
            backgroundColor: 'action.hover',
          },
        }}
      >
        <AssignmentIcon sx={{ mr: 2 }} />
        <Typography variant="body1" sx={{ flexGrow: 1, textAlign: 'left' }}>
          Tasks
        </Typography>
        <KeyboardArrowDownIcon
          sx={{
            transform: open ? 'rotate(180deg)' : 'rotate(0)',
            transition: 'transform 0.2s',
          }}
        />
      </Button>
      <Menu
        id="tasks-menu"
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        MenuListProps={{
          'aria-labelledby': 'tasks-button',
        }}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
      >
        <MenuItem onClick={() => handleOptionClick('kanban')}>Kanban</MenuItem>
        <MenuItem onClick={() => handleOptionClick('view-details')}>View Details</MenuItem>
      </Menu>
    </Box>
  );
};

export default TasksButton; 