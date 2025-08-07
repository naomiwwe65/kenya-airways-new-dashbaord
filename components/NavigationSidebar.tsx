import React from 'react';
import {
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  Divider,
  Card,
  CardContent,
  Button,
  Badge,
  Stack
} from '@mui/material';
import { styled } from '@mui/material/styles';
import DashboardIcon from '@mui/icons-material/Dashboard';
import InventoryIcon from '@mui/icons-material/Inventory';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import BuildIcon from '@mui/icons-material/Build';
import UploadFileIcon from '@mui/icons-material/UploadFile';
import AnalyticsIcon from '@mui/icons-material/Analytics';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import SettingsIcon from '@mui/icons-material/Settings';
import PeopleIcon from '@mui/icons-material/People';
import HelpIcon from '@mui/icons-material/Help';
import WarningIcon from '@mui/icons-material/Warning';
import PendingIcon from '@mui/icons-material/Pending';

const DRAWER_WIDTH = 280;

const GlassDrawer = styled(Drawer)(({ theme }) => ({
  width: DRAWER_WIDTH,
  flexShrink: 0,
  '& .MuiDrawer-paper': {
    width: DRAWER_WIDTH,
    boxSizing: 'border-box',
    background: 'rgba(0, 0, 0, 0.8)',
    backdropFilter: 'blur(20px)',
    border: 'none',
    borderRight: '1px solid rgba(255, 255, 255, 0.1)'
  }
}));

const NavListItem = styled(ListItemButton)(({ theme }) => ({
  borderRadius: '12px',
  margin: '4px 12px',
  '&:hover': {
    background: 'rgba(255, 255, 255, 0.1)'
  },
  '&.Mui-selected': {
    background: 'rgba(236, 34, 39, 0.2)',
    '&:hover': {
      background: 'rgba(236, 34, 39, 0.3)'
    }
  }
}));

const AlertCard = styled(Card)(({ theme }) => ({
  margin: '12px',
  background: 'rgba(255, 255, 255, 0.05)',
  backdropFilter: 'blur(20px)',
  border: '1px solid rgba(255, 255, 255, 0.1)',
  borderRadius: '12px'
}));

interface NavigationSidebarProps {
  selectedItem: string;
  onItemSelect: (item: string) => void;
  lowStockCount?: number;
  pendingOrdersCount?: number;
}

const NavigationSidebar: React.FC<NavigationSidebarProps> = ({
  selectedItem,
  onItemSelect,
  lowStockCount = 0,
  pendingOrdersCount = 0
}) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <DashboardIcon /> },
    { id: 'inventory', label: 'Inventory', icon: <InventoryIcon /> },
    { id: 'orders', label: 'Orders', icon: <ShoppingCartIcon /> },
    { id: 'mro-tasks', label: 'MRO Tasks', icon: <BuildIcon /> },
    { id: 'file-upload', label: 'File Upload', icon: <UploadFileIcon /> },
    { id: 'analytics', label: 'Analytics', icon: <AnalyticsIcon /> },
    { id: 'suppliers', label: 'Suppliers', icon: <LocalShippingIcon /> }
  ];

  const alertItems = [
    {
      id: 'low-stock',
      label: 'Low Stock Items',
      count: lowStockCount,
      icon: <WarningIcon />,
      color: 'error' as const
    },
    {
      id: 'pending-orders',
      label: 'Pending Orders',
      count: pendingOrdersCount,
      icon: <PendingIcon />,
      color: 'success' as const
    }
  ];

  const adminItems = [
    { id: 'settings', label: 'Settings', icon: <SettingsIcon /> },
    { id: 'users', label: 'Users', icon: <PeopleIcon /> }
  ];

  return (
    <GlassDrawer variant="permanent" anchor="left">
      <Stack sx={{ height: '100vh', pt: 10 }}>
        {/* Main Navigation */}
        <List sx={{ px: 1 }}>
          {menuItems.map((item) => (
            <ListItem key={item.id} disablePadding>
              <NavListItem
                selected={selectedItem === item.id}
                onClick={() => onItemSelect(item.id)}
              >
                <ListItemIcon sx={{ color: 'text.primary', minWidth: 40 }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{
                    fontSize: '0.875rem',
                    fontWeight: selectedItem === item.id ? 600 : 400
                  }}
                />
              </NavListItem>
            </ListItem>
          ))}
        </List>

        {/* Alerts Section */}
        <Typography
          variant="overline"
          sx={{
            px: 2,
            py: 1,
            color: 'text.secondary',
            fontSize: '0.75rem',
            fontWeight: 600
          }}
        >
          ALERTS
        </Typography>
        
        <List sx={{ px: 1 }}>
          {alertItems.map((item) => (
            <ListItem key={item.id} disablePadding>
              <NavListItem onClick={() => onItemSelect(item.id)}>
                <ListItemIcon sx={{ color: `${item.color}.main`, minWidth: 40 }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={
                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                      <span>{item.label}</span>
                      <Badge
                        badgeContent={item.count}
                        color={item.color}
                        sx={{ '& .MuiBadge-badge': { fontSize: '0.75rem' } }}
                      />
                    </Stack>
                  }
                  primaryTypographyProps={{
                    fontSize: '0.875rem'
                  }}
                />
              </NavListItem>
            </ListItem>
          ))}
        </List>

        {/* Admin Section */}
        <Typography
          variant="overline"
          sx={{
            px: 2,
            py: 1,
            color: 'text.secondary',
            fontSize: '0.75rem',
            fontWeight: 600
          }}
        >
          ADMIN
        </Typography>
        
        <List sx={{ px: 1 }}>
          {adminItems.map((item) => (
            <ListItem key={item.id} disablePadding>
              <NavListItem
                selected={selectedItem === item.id}
                onClick={() => onItemSelect(item.id)}
              >
                <ListItemIcon sx={{ color: 'text.primary', minWidth: 40 }}>
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{
                    fontSize: '0.875rem',
                    fontWeight: selectedItem === item.id ? 600 : 400
                  }}
                />
              </NavListItem>
            </ListItem>
          ))}
        </List>

        {/* Support Card */}
        <Stack sx={{ mt: 'auto', p: 1 }}>
          <AlertCard>
            <CardContent sx={{ p: 2, '&:last-child': { pb: 2 } }}>
              <Stack spacing={1} alignItems="center" textAlign="center">
                <HelpIcon sx={{ color: 'primary.main', fontSize: 32 }} />
                <Typography variant="subtitle2" sx={{ fontWeight: 600 }}>
                  Support Center
                </Typography>
                <Typography variant="caption" sx={{ color: 'text.secondary' }}>
                  Need help with the system? Contact our support team.
                </Typography>
                <Button
                  variant="contained"
                  size="small"
                  fullWidth
                  sx={{
                    mt: 1,
                    background: 'linear-gradient(45deg, #EC2227, #FF5757)',
                    fontSize: '0.75rem'
                  }}
                >
                  Contact Support
                </Button>
              </Stack>
            </CardContent>
          </AlertCard>
        </Stack>
      </Stack>
    </GlassDrawer>
  );
};

export default NavigationSidebar;