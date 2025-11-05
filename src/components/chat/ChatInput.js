import { Box, IconButton, InputBase } from '@mui/material';
import {
  Send as SendIcon,
  AttachFile as AttachFileIcon,
  Mic as MicIcon,
  EmojiEmotions as EmojiIcon,
} from '@mui/icons-material';

const ChatInput = ({ value, onChange, onSubmit }) => {
  return (
    <Box
      component="form"
      onSubmit={onSubmit}
      sx={{
        p: 2,
        borderTop: '1px solid',
        borderColor: 'divider',
        display: 'flex',
        alignItems: 'center',
        gap: 1
      }}
    >
      <IconButton>
        <EmojiIcon />
      </IconButton>
      <IconButton>
        <AttachFileIcon />
      </IconButton>
      <InputBase
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Type a message"
        sx={{ flex: 1 }}
      />
      <IconButton>
        <MicIcon />
      </IconButton>
      <IconButton type="submit" color="primary">
        <SendIcon />
      </IconButton>
    </Box>
  );
};

export default ChatInput; 