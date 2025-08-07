import React from 'react';
import { Card, CardContent, Typography, Stack, Chip } from '@mui/material';
import { styled } from '@mui/material/styles';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';
import RemoveIcon from '@mui/icons-material/Remove';

const GlassCard = styled(Card)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.06)',
  backdropFilter: 'blur(16px)',
  border: '1px solid rgba(255, 255, 255, 0.12)',
  borderRadius: '14px',
  padding: theme.spacing(1.5),
  height: '100%',
  boxShadow: '0 10px 24px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.06)',
  transition: 'transform 180ms ease, box-shadow 180ms ease, border-color 180ms ease',
  '&:hover': {
    transform: 'translateY(-2px)',
    boxShadow: '0 14px 30px rgba(0,0,0,0.28), inset 0 1px 0 rgba(255,255,255,0.08)',
    borderColor: 'rgba(255, 255, 255, 0.18)'
  }
}));

const StatValue = styled(Typography)(({ theme }) => ({
  // Premium but compact numeric size
  fontSize: 'clamp(1rem, 3.4vw, 1.6rem)',
  fontWeight: 800,
  letterSpacing: '-0.02em',
  color: theme.palette.text.primary,
  lineHeight: 1.1,
  wordBreak: 'break-word'
}));

const StatLabel = styled(Typography)(({ theme }) => ({
  // Compact, legible label
  fontSize: '0.78rem',
  color: theme.palette.text.secondary,
  marginBottom: theme.spacing(0.75),
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  display: '-webkit-box',
  WebkitLineClamp: 2,
  WebkitBoxOrient: 'vertical',
  letterSpacing: '0.01em'
}));

interface StatCardProps {
  title: string;
  value: number;
  change: number;
  period: string;
  icon?: React.ReactNode;
  accentColor?: string;
}

const formatNumber = (num: number): string => {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K';
  }
  return num.toString();
};

const StatCard: React.FC<StatCardProps> = ({ title, value, change, period, icon, accentColor }) => {
  const getTrendIcon = () => {
    if (change > 0) return <TrendingUpIcon sx={{ fontSize: 16 }} />;
    if (change < 0) return <TrendingDownIcon sx={{ fontSize: 16 }} />;
    return <RemoveIcon sx={{ fontSize: 16 }} />;
  };

  const getTrendColor = () => {
    if (change > 0) return 'success';
    if (change < 0) return 'error';
    return 'default';
  };

  const getTrendText = () => {
    if (change === 0) return `Same as ${period}`;
    const direction = change > 0 ? 'more' : 'less';
    const absChange = Math.abs(change);
    return `${absChange} ${direction} than ${period}`;
  };

  return (
    <GlassCard>
      <CardContent sx={{ p: { xs: 1.5, sm: 1.75 }, '&:last-child': { pb: { xs: 1.5, sm: 1.75 } } }}>
        <Stack spacing={1.25}>
          <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ gap: 1 }}>
            <StatLabel>{title}</StatLabel>
            {/* Compact icon container */}
            {icon && (
              <span style={{ display: 'inline-flex', alignItems: 'center' }}>
                {icon}
              </span>
            )}
          </Stack>

          <Stack direction="row" alignItems="baseline" spacing={1}>
            <StatValue>{formatNumber(value)}</StatValue>
            {/* thin accent bar for premium feel */}
            <span
              style={{
                display: 'inline-block',
                height: 6,
                width: 6,
                borderRadius: 999,
                background: accentColor || 'rgba(236, 34, 39, 0.85)'
              }}
            />
          </Stack>

          <Chip
            icon={getTrendIcon()}
            label={getTrendText()}
            size="small"
            color={getTrendColor()}
            variant="outlined"
            sx={{
              alignSelf: 'flex-start',
              fontSize: '0.7rem',
              height: 20,
              maxWidth: '100%',
              px: 0.5,
              borderColor: 'rgba(255,255,255,0.16)'
            }}
          />
        </Stack>
      </CardContent>
    </GlassCard>
  );
};

export default StatCard;