import React from 'react';
import { Card, CardContent, Typography, Stack, Select, MenuItem, FormControl } from '@mui/material';
import { styled } from '@mui/material/styles';
import { PieChart } from '@mui/x-charts';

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

interface PartsCategoryData {
  category: string;
  value: number;
  color: string;
}

interface PartsCategoryChartProps {
  data: PartsCategoryData[];
  selectedCategory?: string;
  onCategoryChange?: (category: string) => void;
}

const PartsCategoryChart: React.FC<PartsCategoryChartProps> = ({
  data,
  selectedCategory = 'All Categories',
  onCategoryChange
}) => {
  const chartData = data.map((item, index) => ({
    id: index,
    value: item.value,
    label: item.category,
    color: item.color
  }));

  return (
    <GlassCard>
      <CardContent sx={{ p: { xs: 2, sm: 3 } }}>
        <Stack direction={{ xs: 'column', sm: 'row' }} justifyContent="space-between" alignItems={{ xs: 'flex-start', sm: 'center' }} mb={2} sx={{ gap: 1 }}>
          <Typography variant="h6" sx={{ fontWeight: 600, color: 'text.primary', fontSize: { xs: '1rem', sm: '1.1rem' } }}>
            Parts by Category
          </Typography>
          <FormControl size="small">
            <ChartSelect
              value={selectedCategory}
              onChange={(e) => onCategoryChange?.(e.target.value as string)}
              sx={{ minWidth: 160 }}
            >
              <MenuItem value="All Categories">All Categories</MenuItem>
              <MenuItem value="Engine Components">Engine Components</MenuItem>
              <MenuItem value="Hydraulic Systems">Hydraulic Systems</MenuItem>
              <MenuItem value="Avionics">Avionics</MenuItem>
              <MenuItem value="Landing Gear">Landing Gear</MenuItem>
              <MenuItem value="Fuel Systems">Fuel Systems</MenuItem>
              <MenuItem value="Other">Other</MenuItem>
            </ChartSelect>
          </FormControl>
        </Stack>

        <PieChart
          series={[
            {
              data: chartData,
              highlightScope: { fade: 'global', highlight: 'item' },
              faded: { innerRadius: 30, additionalRadius: -30, color: 'gray' },
              innerRadius: 36,
              outerRadius: 110,
              paddingAngle: 2,
              cornerRadius: 4
            }
          ]}
          width={undefined as unknown as number}
          height={280}
          slotProps={{
            legend: {
              direction: 'vertical',
              position: { vertical: 'middle', horizontal: 'end' },
              labelStyle: {
                fill: 'rgba(255, 255, 255, 0.85)',
                fontSize: 11
              }
            }
          }}
          sx={{
            width: '100%',
            maxWidth: '100%',
            '& .MuiChartsLegend-series': {
              fill: 'rgba(255, 255, 255, 0.85)'
            },
            '& .MuiChartsTooltip-root': {
              backgroundColor: 'rgba(0, 0, 0, 0.8)',
              backdropFilter: 'blur(10px)',
              border: '1px solid rgba(255, 255, 255, 0.2)',
              borderRadius: '8px'
            }
          }}
        />
      </CardContent>
    </GlassCard>
  );
};

export default PartsCategoryChart;