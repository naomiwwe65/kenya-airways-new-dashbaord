import React, { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Stack,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Paper,
  Card,
  CardContent
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { LineChart } from '@mui/x-charts';
import { BarChart } from '@mui/x-charts';
import { PieChart } from '@mui/x-charts';
import SaveAltIcon from '@mui/icons-material/SaveAlt';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import InventoryIcon from '@mui/icons-material/Inventory';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import BuildIcon from '@mui/icons-material/Build';

import { mockAnalyticsData } from '../data/extendedMockData';

const PageContainer = styled(Box)(({ theme }) => ({
  padding: theme.spacing(3),
  minHeight: '100vh',
  width: '100%',
  position: 'relative'
}));

const GlassCard = styled(Paper)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.05)',
  backdropFilter: 'blur(20px)',
  border: '1px solid rgba(255, 255, 255, 0.1)',
  borderRadius: '16px',
  padding: theme.spacing(3),
  height: '100%'
}));

const MetricCard = styled(Card)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.05)',
  backdropFilter: 'blur(20px)',
  border: '1px solid rgba(255, 255, 255, 0.1)',
  borderRadius: '16px',
  padding: theme.spacing(2),
  height: '100%'
}));

const MetricValue = styled(Typography)(({ theme }) => ({
  fontSize: '2rem',
  fontWeight: 700,
  color: theme.palette.text.primary,
  lineHeight: 1
}));

const MetricLabel = styled(Typography)(({ theme }) => ({
  fontSize: '0.875rem',
  color: theme.palette.text.secondary,
  marginBottom: theme.spacing(1)
}));

const AnalyticsPage: React.FC = () => {
  const [dateRange, setDateRange] = useState('Last 30 Days');
  const [selectedMetric, setSelectedMetric] = useState('inventory');

  const { inventoryMetrics, orderMetrics, mroMetrics, costAnalysis, partUsageTrend, topUsedParts } = mockAnalyticsData;

  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatPercentage = (value: number): string => {
    return `${value.toFixed(1)}%`;
  };

  const costChartData = costAnalysis.map(item => ({
    month: item.month,
    actual: item.cost / 1000, // Convert to thousands
    budget: item.budget / 1000
  }));

  const usageTrendData = partUsageTrend.map(item => ({
    date: new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    usage: item.usage
  }));

  const topPartsData = topUsedParts.map((part, index) => ({
    id: index,
    label: part.partNumber,
    value: part.usage,
    color: ['#EC2227', '#1E40AF', '#059669', '#F59E0B', '#7C3AED'][index]
  }));

  return (
    <PageContainer>
      <Stack spacing={3}>
        {/* Header */}
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography variant="h4" sx={{ fontWeight: 700, color: 'text.primary' }}>
            Analytics & Reports
          </Typography>
          <Stack direction="row" spacing={2}>
            <FormControl sx={{ minWidth: 150 }}>
              <InputLabel>Date Range</InputLabel>
              <Select
                value={dateRange}
                label="Date Range"
                onChange={(e) => setDateRange(e.target.value)}
              >
                <MenuItem value="Last 7 Days">Last 7 Days</MenuItem>
                <MenuItem value="Last 30 Days">Last 30 Days</MenuItem>
                <MenuItem value="Last 90 Days">Last 90 Days</MenuItem>
                <MenuItem value="Last Year">Last Year</MenuItem>
              </Select>
            </FormControl>
            <Button
              variant="contained"
              startIcon={<SaveAltIcon />}
              sx={{
                background: 'linear-gradient(45deg, #EC2227, #FF5757)',
                '&:hover': {
                  background: 'linear-gradient(45deg, #B71C1C, #EC2227)'
                }
              }}
            >
              Export Report
            </Button>
          </Stack>
        </Stack>

        {/* Key Metrics Cards */}
        <Stack direction="row" spacing={3}>
          <MetricCard>
            <CardContent>
              <Stack spacing={2}>
                <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                  <MetricLabel>Total Inventory Value</MetricLabel>
                  <InventoryIcon sx={{ color: 'primary.main' }} />
                </Stack>
                <MetricValue>{formatCurrency(inventoryMetrics.totalValue)}</MetricValue>
                <Typography variant="caption" sx={{ color: 'success.main' }}>
                  <TrendingUpIcon sx={{ fontSize: 16, mr: 0.5 }} />
                  {formatPercentage(inventoryMetrics.stockAccuracy)} accuracy
                </Typography>
              </Stack>
            </CardContent>
          </MetricCard>

          <MetricCard>
            <CardContent>
              <Stack spacing={2}>
                <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                  <MetricLabel>Total Orders</MetricLabel>
                  <ShoppingCartIcon sx={{ color: 'info.main' }} />
                </Stack>
                <MetricValue>{orderMetrics.totalOrders}</MetricValue>
                <Typography variant="caption" sx={{ color: 'success.main' }}>
                  <TrendingUpIcon sx={{ fontSize: 16, mr: 0.5 }} />
                  {formatPercentage(orderMetrics.completionRate)} completion rate
                </Typography>
              </Stack>
            </CardContent>
          </MetricCard>

          <MetricCard>
            <CardContent>
              <Stack spacing={2}>
                <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                  <MetricLabel>Active MRO Tasks</MetricLabel>
                  <BuildIcon sx={{ color: 'warning.main' }} />
                </Stack>
                <MetricValue>{mroMetrics.activeTasks}</MetricValue>
                <Typography variant="caption" sx={{ color: 'success.main' }}>
                  <TrendingUpIcon sx={{ fontSize: 16, mr: 0.5 }} />
                  {formatPercentage(mroMetrics.onTimeCompletion)} on-time completion
                </Typography>
              </Stack>
            </CardContent>
          </MetricCard>

          <MetricCard>
            <CardContent>
              <Stack spacing={2}>
                <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                  <MetricLabel>Avg Lead Time</MetricLabel>
                  <TrendingUpIcon sx={{ color: 'success.main' }} />
                </Stack>
                <MetricValue>{inventoryMetrics.avgLeadTime} days</MetricValue>
                <Typography variant="caption" sx={{ color: 'info.main' }}>
                  Turnover rate: {inventoryMetrics.turnoverRate}x
                </Typography>
              </Stack>
            </CardContent>
          </MetricCard>
        </Stack>

        {/* Charts Row 1 */}
        <Stack direction="row" spacing={3} sx={{ height: 400 }}>
          {/* Cost Analysis */}
          <GlassCard sx={{ flex: 1 }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
              <Typography variant="h6" sx={{ fontWeight: 600, color: 'text.primary' }}>
                Cost Analysis (KES '000)
              </Typography>
            </Stack>
            <BarChart
              dataset={costChartData}
              xAxis={[{ scaleType: 'band', dataKey: 'month' }]}
              series={[
                { dataKey: 'actual', label: 'Actual Cost', color: '#EC2227' },
                { dataKey: 'budget', label: 'Budget', color: '#1E40AF' }
              ]}
              width={500}
              height={320}
              sx={{
                '& .MuiChartsAxis-line': {
                  stroke: 'rgba(255, 255, 255, 0.2)'
                },
                '& .MuiChartsAxis-tick': {
                  stroke: 'rgba(255, 255, 255, 0.2)'
                },
                '& .MuiChartsAxis-tickLabel': {
                  fill: 'rgba(255, 255, 255, 0.7)'
                },
                '& .MuiChartsLegend-series': {
                  fill: 'rgba(255, 255, 255, 0.8)'
                }
              }}
            />
          </GlassCard>

          {/* Parts Usage Trend */}
          <GlassCard sx={{ flex: 1 }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
              <Typography variant="h6" sx={{ fontWeight: 600, color: 'text.primary' }}>
                Parts Usage Trend
              </Typography>
            </Stack>
            <LineChart
              dataset={usageTrendData}
              xAxis={[{ scaleType: 'point', dataKey: 'date' }]}
              series={[
                { dataKey: 'usage', label: 'Parts Used', color: '#059669', curve: 'smooth' }
              ]}
              width={500}
              height={320}
              sx={{
                '& .MuiChartsAxis-line': {
                  stroke: 'rgba(255, 255, 255, 0.2)'
                },
                '& .MuiChartsAxis-tick': {
                  stroke: 'rgba(255, 255, 255, 0.2)'
                },
                '& .MuiChartsAxis-tickLabel': {
                  fill: 'rgba(255, 255, 255, 0.7)'
                },
                '& .MuiChartsLegend-series': {
                  fill: 'rgba(255, 255, 255, 0.8)'
                }
              }}
            />
          </GlassCard>
        </Stack>

        {/* Charts Row 2 */}
        <Stack direction="row" spacing={3} sx={{ height: 400 }}>
          {/* Top Used Parts */}
          <GlassCard sx={{ flex: 1 }}>
            <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
              <Typography variant="h6" sx={{ fontWeight: 600, color: 'text.primary' }}>
                Top Used Parts
              </Typography>
            </Stack>
            <PieChart
              series={[
                {
                  data: topPartsData,
                  highlightScope: { faded: 'global', highlighted: 'item' },
                  faded: { innerRadius: 30, additionalRadius: -30, color: 'gray' },
                  innerRadius: 40,
                  outerRadius: 120,
                  paddingAngle: 2,
                  cornerRadius: 4
                }
              ]}
              width={500}
              height={320}
              slotProps={{
                legend: {
                  direction: 'column',
                  position: { vertical: 'middle', horizontal: 'right' },
                  padding: 0,
                  itemMarkWidth: 12,
                  itemMarkHeight: 12,
                  markGap: 8,
                  itemGap: 8,
                  labelStyle: {
                    fill: 'rgba(255, 255, 255, 0.8)',
                    fontSize: 12
                  }
                }
              }}
            />
          </GlassCard>

          {/* Performance Metrics */}
          <GlassCard sx={{ flex: 1 }}>
            <Typography variant="h6" sx={{ fontWeight: 600, color: 'text.primary', mb: 3 }}>
              Performance Metrics
            </Typography>
            <Stack spacing={3}>
              <Stack>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    Inventory Turnover Rate
                  </Typography>
                  <Typography variant="h6" sx={{ color: 'text.primary' }}>
                    {inventoryMetrics.turnoverRate}x
                  </Typography>
                </Stack>
                <Box
                  sx={{
                    height: 8,
                    background: 'rgba(255, 255, 255, 0.1)',
                    borderRadius: 4,
                    mt: 1,
                    overflow: 'hidden'
                  }}
                >
                  <Box
                    sx={{
                      height: '100%',
                      width: `${(inventoryMetrics.turnoverRate / 10) * 100}%`,
                      background: 'linear-gradient(45deg, #EC2227, #FF5757)',
                      borderRadius: 4
                    }}
                  />
                </Box>
              </Stack>

              <Stack>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    Order Completion Rate
                  </Typography>
                  <Typography variant="h6" sx={{ color: 'text.primary' }}>
                    {formatPercentage(orderMetrics.completionRate)}
                  </Typography>
                </Stack>
                <Box
                  sx={{
                    height: 8,
                    background: 'rgba(255, 255, 255, 0.1)',
                    borderRadius: 4,
                    mt: 1,
                    overflow: 'hidden'
                  }}
                >
                  <Box
                    sx={{
                      height: '100%',
                      width: `${orderMetrics.completionRate}%`,
                      background: 'linear-gradient(45deg, #059669, #10B981)',
                      borderRadius: 4
                    }}
                  />
                </Box>
              </Stack>

              <Stack>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    Stock Accuracy
                  </Typography>
                  <Typography variant="h6" sx={{ color: 'text.primary' }}>
                    {formatPercentage(inventoryMetrics.stockAccuracy)}
                  </Typography>
                </Stack>
                <Box
                  sx={{
                    height: 8,
                    background: 'rgba(255, 255, 255, 0.1)',
                    borderRadius: 4,
                    mt: 1,
                    overflow: 'hidden'
                  }}
                >
                  <Box
                    sx={{
                      height: '100%',
                      width: `${inventoryMetrics.stockAccuracy}%`,
                      background: 'linear-gradient(45deg, #1E40AF, #3B82F6)',
                      borderRadius: 4
                    }}
                  />
                </Box>
              </Stack>

              <Stack>
                <Stack direction="row" justifyContent="space-between" alignItems="center">
                  <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                    MRO On-Time Completion
                  </Typography>
                  <Typography variant="h6" sx={{ color: 'text.primary' }}>
                    {formatPercentage(mroMetrics.onTimeCompletion)}
                  </Typography>
                </Stack>
                <Box
                  sx={{
                    height: 8,
                    background: 'rgba(255, 255, 255, 0.1)',
                    borderRadius: 4,
                    mt: 1,
                    overflow: 'hidden'
                  }}
                >
                  <Box
                    sx={{
                      height: '100%',
                      width: `${mroMetrics.onTimeCompletion}%`,
                      background: 'linear-gradient(45deg, #F59E0B, #FBBF24)',
                      borderRadius: 4
                    }}
                  />
                </Box>
              </Stack>
            </Stack>
          </GlassCard>
        </Stack>
      </Stack>
    </PageContainer>
  );
};

export default AnalyticsPage;