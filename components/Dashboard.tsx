import React, { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Stack,
  List,
  Link,
  Paper
} from '@mui/material';
import { styled } from '@mui/material/styles';
import SaveAltIcon from '@mui/icons-material/SaveAlt';
import InventoryIcon from '@mui/icons-material/Inventory';
import WarningIcon from '@mui/icons-material/Warning';
import PendingIcon from '@mui/icons-material/Pending';
import BuildIcon from '@mui/icons-material/Build';

import StatCard from './StatCard';
import dynamic from 'next/dynamic';
// Client-only charts to avoid SSR hydration variance from MUI X Charts
const InventoryTrendChart = dynamic(() => import('./InventoryTrendChart'), { ssr: false });
const PartsCategoryChart = dynamic(() => import('./PartsCategoryChart'), { ssr: false });
import ActivityItem from './ActivityItem';
import LowStockItem from './LowStockItem';
import { mockQuery } from '../data/dashboardMockData';

const DashboardContainer = styled(Box)(({ theme }) => ({
  padding: theme.spacing(3),
  minHeight: '100vh',
  width: '100%',
  position: 'relative',
  '&::before': {
    content: '""',
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'radial-gradient(circle at 20% 80%, rgba(236, 34, 39, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(30, 64, 175, 0.1) 0%, transparent 50%)',
    pointerEvents: 'none'
  }
}));

const ContentSection = styled(Paper)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.05)',
  backdropFilter: 'blur(20px)',
  border: '1px solid rgba(255, 255, 255, 0.1)',
  borderRadius: '16px',
  padding: theme.spacing(3),
  height: '100%'
}));

const Dashboard: React.FC = () => {
  const [selectedDateRange, setSelectedDateRange] = useState('Last 30 Days');
  const [selectedCategory, setSelectedCategory] = useState('All Categories');

  const { dashboardStats, inventoryTrendData, partsCategoryData, recentActivities, lowStockItems } = mockQuery;

  // SSR/CSR-stable date formatting: use UTC and a fixed ISO-like format to avoid locale discrepancies
  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    const y = date.getUTCFullYear();
    const m = String(date.getUTCMonth() + 1).padStart(2, '0');
    const d = String(date.getUTCDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  };

  return (
    <DashboardContainer>
      <Box sx={{ position: 'relative', zIndex: 1 }}>
        {/* Header */}
        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={4}>
          <Typography variant="h4" sx={{ fontWeight: 700, color: 'text.primary' }}>
            Dashboard
          </Typography>
          <Stack direction="row" spacing={2} alignItems="center">
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {formatDate('2025-07-26T00:00:00.000Z')}
            </Typography>
            <Button
              variant="contained"
              startIcon={<SaveAltIcon />}
              sx={{
                background: 'linear-gradient(45deg, #EC2227, #FF5757)',
                color: 'white',
                '&:hover': {
                  background: 'linear-gradient(45deg, #B71C1C, #EC2227)'
                }
              }}
            >
              Export Report
            </Button>
          </Stack>
        </Stack>

        {/* Stats Cards */}
        <Stack
          direction="row"
          spacing={3}
          mb={4}
          sx={{
            flexWrap: 'wrap',
            // Ensure KPI cards don't collide with other sections on smaller widths
            '& > *': {
              flex: '1 1 240px', // grow/shrink with a sensible min width
              minWidth: 240
            }
          }}
        >
          <StatCard
            title="Total Inventory Items"
            value={dashboardStats.totalInventoryItems.value}
            change={dashboardStats.totalInventoryItems.change}
            period={dashboardStats.totalInventoryItems.period}
            icon={<InventoryIcon sx={{ color: 'primary.main' }} />}
          />
          <StatCard
            title="Low Stock Items"
            value={dashboardStats.lowStockItems.value}
            change={dashboardStats.lowStockItems.change}
            period={dashboardStats.lowStockItems.period}
            icon={<WarningIcon sx={{ color: 'error.main' }} />}
          />
          <StatCard
            title="Pending Orders"
            value={dashboardStats.pendingOrders.value}
            change={dashboardStats.pendingOrders.change}
            period={dashboardStats.pendingOrders.period}
            icon={<PendingIcon sx={{ color: 'success.main' }} />}
          />
          <StatCard
            title="Active MRO Tasks"
            value={dashboardStats.activeMROTasks.value}
            change={dashboardStats.activeMROTasks.change}
            period={dashboardStats.activeMROTasks.period}
            icon={<BuildIcon sx={{ color: 'warning.main' }} />}
          />
        </Stack>

        {/* Charts */}
        <Stack direction="row" spacing={3} mb={4} sx={{ height: 400 }}>
          <Box sx={{ flex: 1 }}>
            <InventoryTrendChart
              data={inventoryTrendData}
              selectedPeriod={selectedDateRange}
              onPeriodChange={setSelectedDateRange}
            />
          </Box>
          <Box sx={{ flex: 1 }}>
            <PartsCategoryChart
              data={partsCategoryData}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
            />
          </Box>
        </Stack>

        {/* Bottom Section */}
        <Stack
          direction="row"
          spacing={3}
          sx={{
            height: 400,
            flexWrap: 'wrap',
            '& > *': {
              minWidth: 300,
              flex: '1 1 300px'
            }
          }}
        >
          {/* Recent Activities */}
          <Box sx={{ flex: 1 }}>
            <ContentSection>
              <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h6" sx={{ fontWeight: 600, color: 'text.primary' }}>
                  Recent Activities
                </Typography>
                <Link
                  href="#"
                  sx={{
                    color: 'primary.main',
                    textDecoration: 'none',
                    fontSize: '0.875rem',
                    '&:hover': { textDecoration: 'underline' }
                  }}
                >
                  View All
                </Link>
              </Stack>
              <List sx={{ p: 0 }}>
                {recentActivities.map((activity) => (
                  <ActivityItem
                    key={activity.id}
                    title={activity.title}
                    description={activity.description}
                    timestamp={activity.timestamp}
                    icon={activity.icon}
                  />
                ))}
              </List>
            </ContentSection>
          </Box>

          {/* Low Stock Items */}
          <Box sx={{ flex: 1 }}>
            <ContentSection>
              <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h6" sx={{ fontWeight: 600, color: 'text.primary' }}>
                  Low Stock Items
                </Typography>
                <Link
                  href="#"
                  sx={{
                    color: 'primary.main',
                    textDecoration: 'none',
                    fontSize: '0.875rem',
                    '&:hover': { textDecoration: 'underline' }
                  }}
                >
                  View All
                </Link>
              </Stack>
              <List sx={{ p: 0 }}>
                {lowStockItems.map((item) => (
                  <LowStockItem
                    key={item.id}
                    partNumber={item.partNumber}
                    name={item.name}
                    currentStock={item.currentStock}
                    minimumStock={item.minimumStock}
                    onOrder={() => console.log(`Order ${item.partNumber}`)}
                  />
                ))}
              </List>
            </ContentSection>
          </Box>
        </Stack>
      </Box>
    </DashboardContainer>
  );
};

export default Dashboard;