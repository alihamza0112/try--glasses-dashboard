import React from 'react';
import { 
  Box, 
  Typography, 
  Avatar, 
  Button,
  TextField,
  IconButton
} from '@mui/material';
import AttachFileIcon from '@mui/icons-material/AttachFile';
import TagIcon from '@mui/icons-material/Tag';

const Comment = ({ author, time, content, avatar }) => (
  <Box sx={{ mb: 3, display: 'flex', gap: 2 }}>
    <Avatar src={avatar} sx={{ width: 32, height: 32 }} />
    <Box>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
        <Typography sx={{ fontWeight: 600, color: '#2D3748', fontSize: '0.875rem' }}>
          {author}
        </Typography>
        <Typography sx={{ color: '#718096', fontSize: '0.75rem' }}>
          {time}
        </Typography>
      </Box>
      <Typography sx={{ color: '#4A5568', fontSize: '0.875rem' }}>
        {content}
      </Typography>
      <Button 
        sx={{ 
          mt: 1,
          color: '#718096',
          fontSize: '0.75rem',
          textTransform: 'none',
          p: 0,
          minWidth: 'auto',
          '&:hover': {
            background: 'none',
            color: '#4A5568'
          }
        }}
      >
        Reply
      </Button>
    </Box>
  </Box>
);

const Comments = () => {
  return (
    <Box sx={{ 
      width: 380,
      p: 3,
      bgcolor: '#F8F9FA'
    }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography sx={{ fontSize: '0.875rem', fontWeight: 600, color: '#2D3748' }}>
          Comments (51)
        </Typography>
        <Button
          sx={{ 
            color: '#718096',
            fontSize: '0.875rem',
            textTransform: 'none',
            minWidth: 'auto',
            p: 0
          }}
        >
          Recent
        </Button>
      </Box>

      <Box sx={{ mb: 4 }}>
        <Comment 
          author="Barry Gould"
          time="5 hours ago"
          content="Nice work, makes me think of The Money Pit."
          avatar="/avatars/1.jpg"
        />
        <Comment 
          author="Louis Hill"
          time="3 hours ago"
          content="I'm in the middle of a timelapse animation myself! (Very different though.) Awesome stuff."
          avatar="/avatars/2.jpg"
        />
        <Comment 
          author="Aaron Wilson"
          time="1 day ago"
          content="It would be very nice to have."
          avatar="/avatars/3.jpg"
        />
        <Button
          sx={{ 
            color: '#F56565',
            fontSize: '0.875rem',
            textTransform: 'none',
            display: 'block',
            mx: 'auto',
            mb: 3
          }}
        >
          Load more
        </Button>
      </Box>

      <Box>
        <TextField
          multiline
          rows={4}
          fullWidth
          placeholder="Your comment..."
          sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: 1,
              fontSize: '0.875rem',
              bgcolor: '#fff'
            }
          }}
        />
        <Box sx={{ 
          display: 'flex', 
          justifyContent: 'space-between',
          alignItems: 'center',
          mt: 2
        }}>
          <Box sx={{ display: 'flex', gap: 1 }}>
            <IconButton size="small">
              <AttachFileIcon sx={{ fontSize: '1.25rem' }} />
            </IconButton>
            <IconButton size="small">
              <TagIcon sx={{ fontSize: '1.25rem' }} />
            </IconButton>
          </Box>
          <Button
            variant="contained"
            sx={{ 
              bgcolor: '#10B981',
              color: '#fff',
              textTransform: 'none',
              px: 3,
              '&:hover': {
                bgcolor: '#059669'
              }
            }}
          >
            Submit
          </Button>
        </Box>
      </Box>
    </Box>
  );
};

export default Comments; 