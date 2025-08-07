import React from 'react';
import { ListItem, ListItemText, Button, Stack, Typography, Chip } from '@mui/material';
import { styled } from '@mui/material/styles';
import WarningIcon from '@mui/icons-material/Warning';

const StockListItem = styled(ListItem)(({ theme }) => ({
  padding: theme.spacing(1.5),
  borderRadius: '12px',
  marginBottom: theme.spacing(1),
  background: 'rgba(255, 255, 255, 0.02)',
  border: '1px solid rgba(255, 255, 255, 0.1)',
  '&:hover': {
    background: 'rgba(255, 255, 255, 0.05)'
  }
}));

const OrderButton = styled(Button)(({ theme }) => ({
  background: 'linear-gradient(45deg, #EC2227, #FF5757)',
  color: 'white',
  fontSize: '0.75rem',
  padding: '4px 12px',
  minWidth: 'auto',
  '&:hover': {
    background: 'linear-gradient(45deg, #B71C1C, #EC2227)'
  }
}));

interface LowStockItemProps {
  partNumber: string;
  name: string;
  currentStock: number;
  minimumStock: number;
  onOrder?: () => void;
}

const LowStockItem: React.FC<LowStockItemProps> = ({
  partNumber,
  name,
  currentStock,
  minimumStock,
  onOrder
}) => {
  return (
    <StockListItem>
      <ListItemText
        primary={
          <Stack direction="row" alignItems="center" spacing={1}>
            <WarningIcon sx={{ color: 'error.main', fontSize: 16 }} />
            <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.primary' }}>
              {name} #{partNumber}
            </Typography>
          </Stack>
        }
        secondary={
          <Typography variant="caption" sx={{ color: 'text.secondary' }}>
            {currentStock} in stock (min: {minimumStock})
          </Typography>
        }
      />
      <OrderButton onClick={onOrder} size="small">
        Order
      </OrderButton>
    </StockListItem>
  );
};

export default LowStockItem;