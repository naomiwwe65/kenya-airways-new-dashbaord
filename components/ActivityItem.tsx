import React, { useEffect, useMemo, useState } from 'react';
import { ListItem, ListItemAvatar, ListItemText, Avatar, Typography, Stack } from '@mui/material';
import { styled } from '@mui/material/styles';
import PackageIcon from '@mui/icons-material/Inventory2';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import BuildIcon from '@mui/icons-material/Build';
import WarningIcon from '@mui/icons-material/Warning';

const ActivityListItem = styled(ListItem)(({ theme }) => ({
  padding: theme.spacing(1.5),
  borderRadius: '12px',
  marginBottom: theme.spacing(1),
  '&:hover': {
    background: 'rgba(255, 255, 255, 0.05)'
  }
}));

const ActivityAvatar = styled(Avatar)(({ theme }) => ({
  width: 40,
  height: 40,
  background: 'rgba(255, 255, 255, 0.1)',
  backdropFilter: 'blur(10px)',
  border: '1px solid rgba(255, 255, 255, 0.2)'
}));

interface ActivityItemProps {
  title: string;
  description: string;
  timestamp: string;
  icon: 'package' | 'check-circle' | 'wrench' | 'alert-triangle';
}

/**
 * Avoid SSR/CSR mismatches by:
 * - Rendering deterministic content on the server (absolute UTC date)
 * - Upgrading to "time ago" after mount on the client
 */
const ActivityItem: React.FC<ActivityItemProps> = ({ title, description, timestamp, icon }) => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Mark as mounted on client to enable non-deterministic "time ago"
    setMounted(true);
  }, []);

  const absoluteUtc = useMemo(() => {
    const d = new Date(timestamp);
    const y = d.getUTCFullYear();
    const m = String(d.getUTCMonth() + 1).padStart(2, '0');
    const day = String(d.getUTCDate()).padStart(2, '0');
    const hh = String(d.getUTCHours()).padStart(2, '0');
    const mm = String(d.getUTCMinutes()).padStart(2, '0');
    return `${y}-${m}-${day} ${hh}:${mm} UTC`;
  }, [timestamp]);

  const timeAgo = useMemo(() => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));

    if (diffInHours < 1) return 'Just now';
    if (diffInHours < 24) return `${diffInHours} hour${diffInHours > 1 ? 's' : ''} ago`;
    if (diffInHours < 48) return 'Yesterday';
    const days = Math.floor(diffInHours / 24);
    return `${days} day${days > 1 ? 's' : ''} ago`;
  }, [timestamp]);

  const getIcon = () => {
    switch (icon) {
      case 'package':
        return <PackageIcon sx={{ color: 'success.main' }} />;
      case 'check-circle':
        return <CheckCircleIcon sx={{ color: 'success.main' }} />;
      case 'wrench':
        return <BuildIcon sx={{ color: 'warning.main' }} />;
      case 'alert-triangle':
        return <WarningIcon sx={{ color: 'error.main' }} />;
      default:
        return <PackageIcon sx={{ color: 'text.primary' }} />;
    }
  };

  return (
    <ActivityListItem>
      <ListItemAvatar>
        <ActivityAvatar>
          {getIcon()}
        </ActivityAvatar>
      </ListItemAvatar>
      <ListItemText
        primary={
          <Typography component="span" variant="body2" sx={{ fontWeight: 600, color: 'text.primary' }}>
            {title}
          </Typography>
        }
        secondary={
          // Use fragments and spans to ensure stable inline markup within Typography wrappers
          <>
            <Typography component="span" variant="caption" sx={{ display: 'block', color: 'text.secondary' }}>
              {description}
            </Typography>
            <Typography component="span" variant="caption" sx={{ display: 'block', color: 'text.disabled', fontSize: '0.7rem' }}>
              {mounted ? timeAgo : absoluteUtc}
            </Typography>
          </>
        }
      />
    </ActivityListItem>
  );
};

export default ActivityItem;