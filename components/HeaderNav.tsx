import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  TextField,
  IconButton,
  Badge,
  Avatar,
  Stack,
  InputAdornment
} from '@mui/material';
import { styled } from '@mui/material/styles';
import SearchIcon from '@mui/icons-material/Search';
import NotificationsIcon from '@mui/icons-material/Notifications';

const GlassAppBar = styled(AppBar)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.05)',
  backdropFilter: 'blur(20px)',
  border: '1px solid rgba(255, 255, 255, 0.1)',
  boxShadow: 'none',
  borderRadius: 0
}));

const SearchField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    background: 'rgba(255, 255, 255, 0.1)',
    backdropFilter: 'blur(10px)',
    border: '1px solid rgba(255, 255, 255, 0.2)',
    borderRadius: '12px',
    '& fieldset': {
      border: 'none'
    },
    '&:hover': {
      background: 'rgba(255, 255, 255, 0.15)'
    },
    '&.Mui-focused': {
      background: 'rgba(255, 255, 255, 0.15)'
    }
  },
  '& .MuiInputBase-input': {
    color: theme.palette.text.primary,
    '&::placeholder': {
      color: theme.palette.text.secondary,
      opacity: 1
    }
  }
}));

interface HeaderNavProps {
  user: {
    name: string;
    avatar: string;
  };
  notificationCount?: number;
  onSearch?: (query: string) => void;
}

const HeaderNav: React.FC<HeaderNavProps> = ({ user, notificationCount = 0, onSearch }) => {
  return (
    <GlassAppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
      <Toolbar sx={{ justifyContent: 'space-between', px: 3 }}>
        <Typography
          variant="h6"
          sx={{
            fontWeight: 700,
            color: 'primary.main',
            fontSize: '1.25rem'
          }}
        >
          ✈️ Kenya Airways MRO
        </Typography>

        <SearchField
          placeholder="Search parts, orders, or MRO tasks..."
          size="small"
          sx={{ width: 400 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: 'text.secondary' }} />
              </InputAdornment>
            )
          }}
          onChange={(e) => onSearch?.(e.target.value)}
        />

        <Stack direction="row" alignItems="center" spacing={2}>
          <IconButton color="inherit">
            <Badge badgeContent={notificationCount} color="error">
              <NotificationsIcon />
            </Badge>
          </IconButton>
          
          <Stack direction="row" alignItems="center" spacing={1}>
            <Avatar
              src={user.avatar}
              alt={user.name}
              sx={{ width: 32, height: 32 }}
            />
            <Typography variant="body2" sx={{ color: 'text.primary' }}>
              {user.name}
            </Typography>
          </Stack>
        </Stack>
      </Toolbar>
    </GlassAppBar>
  );
};

export default HeaderNav;