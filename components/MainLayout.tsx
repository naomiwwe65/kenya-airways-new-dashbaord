import React, { useState } from 'react';
import { Box, CssBaseline } from '@mui/material';
import { ThemeProvider } from '@mui/material/styles';
import HeaderNav from './HeaderNav';
import NavigationSidebar from './NavigationSidebar';
import Dashboard from './Dashboard';
import MROJobTrackerPage from './MROJobTrackerPage';
import InventoryPage from './InventoryPage';
import OrdersPage from './OrdersPage';
import AnalyticsPage from './AnalyticsPage';
import FileUploadPage from './FileUploadPage';
import SettingsPage from './SettingsPage';
import theme from '../theme';
import { mockRootProps, mockQuery } from '../data/dashboardMockData';

const DRAWER_WIDTH = 280;

const MainLayout: React.FC = () => {
  const [selectedNavItem, setSelectedNavItem] = useState('dashboard');

  const handleNavItemSelect = (item: string) => {
    setSelectedNavItem(item);
  };

  const handleSearch = (query: string) => {
    console.log('Search query:', query);
    // Implement search functionality
  };

  const renderContent = () => {
    console.log('[MainLayout] selectedNavItem =', selectedNavItem);
    switch (selectedNavItem) {
      case 'dashboard':
        console.log('[MainLayout] Rendering: dashboard');
        return <Dashboard />;
      case 'inventory':
        console.log('[MainLayout] Rendering: InventoryPage');
        return <InventoryPage />;
      case 'orders':
        console.log('[MainLayout] Rendering: OrdersPage');
        return <OrdersPage />;
      case 'mro-tasks':
        console.log('[MainLayout] Rendering: MROJobTrackerPage');
        return <MROJobTrackerPage />;
      case 'analytics':
        console.log('[MainLayout] Rendering: AnalyticsPage');
        return <AnalyticsPage />;
      case 'file-upload':
        console.log('[MainLayout] Rendering: FileUploadPage');
        return <FileUploadPage />;
      case 'settings':
        console.log('[MainLayout] Rendering: SettingsPage');
        return <SettingsPage />;
      case 'users':
        console.log('[MainLayout] Rendering: Users placeholder');
        return (
          <Box sx={{ p: 3, color: 'text.primary' }}>
            <h2>Users</h2>
            <p>Users management page is under construction.</p>
          </Box>
        );
      default:
        console.log('[MainLayout] Rendering: default fallback for', selectedNavItem);
        return (
          <Box sx={{ p: 3, color: 'text.primary' }}>
            <h2>{selectedNavItem.charAt(0).toUpperCase() + selectedNavItem.slice(1)} Page</h2>
            <p>This page is under construction.</p>
          </Box>
        );
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ display: 'flex' }}>
        <HeaderNav
          user={mockRootProps.user}
          notificationCount={mockQuery.notifications.filter(n => !n.read).length}
          onSearch={handleSearch}
        />
        
        <NavigationSidebar
          selectedItem={selectedNavItem}
          onItemSelect={handleNavItemSelect}
          lowStockCount={mockQuery.dashboardStats.lowStockItems.value}
          pendingOrdersCount={mockQuery.dashboardStats.pendingOrders.value}
        />
        
        <Box
          component="main"
          sx={{
            flexGrow: 1,
            width: `calc(100vw - ${DRAWER_WIDTH}px)`,
            mt: '64px', // Height of AppBar
            minHeight: '100vh',
            background: 'linear-gradient(135deg, #1a1a1a 0%, #2d2d2d 50%, #1a1a1a 100%)',
            overflow: 'hidden'
          }}
        >
          {renderContent()}
        </Box>
      </Box>
    </ThemeProvider>
  );
};

export default MainLayout;