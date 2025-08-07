import React from 'react';
import { Card, CardContent, Typography, Stack, Select, MenuItem, FormControl } from '@mui/material';
import { styled } from '@mui/material/styles';
import { LineChart } from '@mui/x-charts';

const GlassCard = styled(Card)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.05)',
  backdropFilter: 'blur(20px)',
  border: '1px solid rgba(255, 255, 255, 0.1)',
  borderRadius: '16px',
  height: '100%'
}));

const ChartSelect = styled(Select)(({ theme }) => ({
  '& .MuiOutlinedInput-notchedOutline': {
    border: '1px solid rgba(255, 255, 255, 0.2)',
    borderRadius: '8px'
  },
  '& .MuiSelect-select': {
    color: theme.palette.text.primary,
    fontSize: '0.875rem',
    padding: '8px 12px'
  }
}));

interface InventoryTrendData {
  date: string;
  partsUsed: number;
  partsOrdered: number;
}

interface InventoryTrendChartProps {
  data: InventoryTrendData[];
  selectedPeriod?: string;
  onPeriodChange?: (period: string) => void;
}

const InventoryTrendChart: React.FC<InventoryTrendChartProps> = ({
  data,
  selectedPeriod = 'Last 30 Days',
  onPeriodChange
}) => {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return `${date.getMonth() + 1}/${date.getDate()}`;
  };

  const xAxisData = data.map(item => formatDate(item.date));
  const partsUsedData = data.map(item => item.partsUsed);
  const partsOrderedData = data.map(item => item.partsOrdered);

  return (
    <GlassCard>
      <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
        <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', sm: 'center' }} mb={2} sx={{ gap: 1 }}>
          <Typography variant="h6" sx={{ fontWeight: 600, color: 'text.primary', fontSize: { xs: '1rem', sm: '1.1rem' } }}>
            Inventory Usage Trend
          </Typography>
          <FormControl size="small">
            <ChartSelect
              value={selectedPeriod}
              onChange={(e) => onPeriodChange?.(e.target.value as string)}
              sx={{ minWidth: 140 }}
            >
              <MenuItem value="Last 7 Days">Last 7 Days</MenuItem>
              <MenuItem value="Last 30 Days">Last 30 Days</MenuItem>
              <MenuItem value="Last 90 Days">Last 90 Days</MenuItem>
            </ChartSelect>
          </FormControl>
        </Stack>

        <LineChart
          width={undefined as unknown as number}
          height={280}
          series={[
            {
              data: partsUsedData,
              label: 'Parts Used',
              color: '#EC2227',
              curve: 'linear'
            },
            {
              data: partsOrderedData,
              label: 'Parts Ordered',
              color: '#1E40AF',
              curve: 'linear'
            }
          ]}
          xAxis={[{
            scaleType: 'point',
            data: xAxisData,
            tickLabelStyle: {
              fill: 'rgba(255, 255, 255, 0.8)',
              fontSize: 11
            }
          }]}
          yAxis={[{
            tickLabelStyle: {
              fill: 'rgba(255, 255, 255, 0.8)',
              fontSize: 11
            }
          }]}
          grid={{ horizontal: true, vertical: false }}
          sx={{
            width: '100%',
            maxWidth: '100%',
            '& .MuiChartsAxis-line': {
              stroke: 'rgba(255, 255, 255, 0.2)'
            },
            '& .MuiChartsAxis-tick': {
              stroke: 'rgba(255, 255, 255, 0.2)'
            },
            '& .MuiChartsGrid-line': {
              stroke: 'rgba(255, 255, 255, 0.1)'
            },
            '& .MuiChartsLegend-series': {
              fill: 'rgba(255, 255, 255, 0.85)'
            }
          }}
          slotProps={{
            legend: {
              direction: 'horizontal',
              position: { vertical: 'bottom', horizontal: 'center' },
              labelStyle: {
                fill: 'rgba(255, 255, 255, 0.85)',
                fontSize: 11
              }
            }
          }}
        />
      </CardContent>
    </GlassCard>
  );
};

export default InventoryTrendChart;