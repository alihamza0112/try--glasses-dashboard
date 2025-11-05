import { Box, IconButton, Typography } from '@mui/material';
import {
  Phone as PhoneIcon,
  Videocam as VideoIcon,
  Info as InfoIcon
} from '@mui/icons-material';

const ChatHeader = ({ contact }) => {
  return (
    <Box
      sx={{
        p: 2,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        borderBottom: '1px solid',
        borderColor: 'divider'
      }}
    >
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Box
          component="img"
          src={contact.avatar}
          alt={contact.name}
          sx={{
            width: 48,
            height: 48,
            borderRadius: '50%',
            mr: 2,
            objectFit: 'cover'
          }}
        />
        <Box>
          <Typography variant="subtitle1" fontWeight="medium">
            {contact.name}
          </Typography>
          <Typography variant="body2" color="success.main">
            {contact.status}
          </Typography>
        </Box>
      </Box>
      <Box sx={{ display: 'flex', gap: 1 }}>
        <IconButton>
          <PhoneIcon />
        </IconButton>
        <IconButton>
          <VideoIcon />
        </IconButton>
        <IconButton>
          <InfoIcon />
        </IconButton>
      </Box>
    </Box>
  );
};

export default ChatHeader; 