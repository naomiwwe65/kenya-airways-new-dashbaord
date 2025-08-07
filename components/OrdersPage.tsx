import React, { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Stack,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Chip,
  InputAdornment,
  Paper,
  Autocomplete
} from '@mui/material';
import { DataGrid, GridColDef, GridActionsCellItem } from '@mui/x-data-grid/DataGrid';
import { styled } from '@mui/material/styles';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import SearchIcon from '@mui/icons-material/Search';
import SaveAltIcon from '@mui/icons-material/SaveAlt';

import { mockOrdersData, mockInventoryData, OrderType } from '../data/extendedMockData';
import { OrderStatus } from '../data/dashboardMockData';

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

const StyledDataGrid = styled(DataGrid as any)(({ theme }) => ({
  border: 'none',
  '& .MuiDataGrid-main': {
    borderRadius: '12px'
  },
  '& .MuiDataGrid-cell': {
    color: theme.palette.text.primary,
    borderColor: 'rgba(255, 255, 255, 0.1)'
  },
  '& .MuiDataGrid-columnHeaders': {
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    color: theme.palette.text.primary,
    borderColor: 'rgba(255, 255, 255, 0.1)'
  },
  '& .MuiDataGrid-row': {
    '&:hover': {
      backgroundColor: 'rgba(255, 255, 255, 0.05)'
    }
  },
  '& .MuiDataGrid-footerContainer': {
    borderColor: 'rgba(255, 255, 255, 0.1)',
    color: theme.palette.text.primary
  }
}));

interface Order {
  id: string;
  orderId: string;
  partId: string;
  partName: string;
  partNumber: string;
  quantity: number;
  orderType: OrderType;
  status: OrderStatus;
  requestedBy: string;
  orderDate: string;
  expectedDate?: string;
  completedDate?: string;
  notes?: string;
}

const OrdersPage: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>(mockOrdersData.orders);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [typeFilter, setTypeFilter] = useState<string>('All');
  const [openDialog, setOpenDialog] = useState(false);
  const [editingOrder, setEditingOrder] = useState<Order | null>(null);
  const [formData, setFormData] = useState({
    partId: '',
    partName: '',
    partNumber: '',
    quantity: 1,
    orderType: OrderType.ISSUE,
    notes: ''
  });

  const getStatusColor = (status: OrderStatus) => {
    switch (status) {
      case OrderStatus.COMPLETED:
        return 'success';
      case OrderStatus.PENDING:
        return 'warning';
      case OrderStatus.CANCELLED:
        return 'error';
      default:
        return 'default';
    }
  };

  const getTypeColor = (type: OrderType) => {
    return type === OrderType.ISSUE ? 'info' : 'secondary';
  };

  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.partName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         order.partNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         order.orderId.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'All' || order.status === statusFilter;
    const matchesType = typeFilter === 'All' || order.orderType === typeFilter;
    return matchesSearch && matchesStatus && matchesType;
  });

  const handleCreateOrder = () => {
    setEditingOrder(null);
    setFormData({
      partId: '',
      partName: '',
      partNumber: '',
      quantity: 1,
      orderType: OrderType.ISSUE,
      notes: ''
    });
    setOpenDialog(true);
  };

  const handleUpdateStatus = (orderId: string, newStatus: OrderStatus) => {
    setOrders(orders.map(order => 
      order.id === orderId 
        ? {
            ...order,
            status: newStatus,
            completedDate: newStatus === OrderStatus.COMPLETED ? new Date().toISOString() : order.completedDate
          }
        : order
    ));
  };

  const handleSaveOrder = () => {
    const newOrder: Order = {
      id: `order-${Date.now()}`,
      orderId: `KQ-${String(orders.length + 1).padStart(6, '0')}`,
      ...formData,
      status: OrderStatus.PENDING,
      requestedBy: 'John Kamau', // Current user
      orderDate: new Date().toISOString(),
      expectedDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString() // 7 days from now
    };
    setOrders([...orders, newOrder]);
    setOpenDialog(false);
  };

  const handlePartSelect = (part: any) => {
    if (part) {
      setFormData({
        ...formData,
        partId: part.id,
        partName: part.name,
        partNumber: part.partNumber
      });
    }
  };

  const columns: GridColDef[] = [
    { field: 'orderId', headerName: 'Order ID', width: 120 },
    { field: 'partNumber', headerName: 'Part Number', width: 130 },
    { field: 'partName', headerName: 'Part Name', width: 200 },
    { 
      field: 'quantity', 
      headerName: 'Quantity', 
      width: 100,
      type: 'number'
    },
    {
      field: 'orderType',
      headerName: 'Type',
      width: 100,
      renderCell: (params) => (
        <Chip
          label={params.value}
          color={getTypeColor(params.value)}
          size="small"
          variant="outlined"
        />
      )
    },
    {
      field: 'status',
      headerName: 'Status',
      width: 120,
      renderCell: (params) => (
        <Chip
          label={params.value}
          color={getStatusColor(params.value)}
          size="small"
          variant="outlined"
        />
      )
    },
    { field: 'requestedBy', headerName: 'Requested By', width: 140 },
    {
      field: 'orderDate',
      headerName: 'Order Date',
      width: 120,
      renderCell: (params) => formatDate(params.value)
    },
    {
      field: 'expectedDate',
      headerName: 'Expected Date',
      width: 130,
      renderCell: (params) => params.value ? formatDate(params.value) : '-'
    },
    {
      field: 'actions',
      type: 'actions',
      headerName: 'Actions',
      width: 120,
      getActions: (params) => {
        const actions = [];
        if (params.row.status === OrderStatus.PENDING) {
          actions.push(
            <GridActionsCellItem
              icon={<EditIcon />}
              label="Complete"
              onClick={() => handleUpdateStatus(params.id as string, OrderStatus.COMPLETED)}
            />
          );
        }
        return actions;
      }
    }
  ];

  return (
    <PageContainer>
      <Stack spacing={3}>
        {/* Header */}
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography variant="h4" sx={{ fontWeight: 700, color: 'text.primary' }}>
            Orders Management
          </Typography>
          <Stack direction="row" spacing={2}>
            <Button
              variant="outlined"
              startIcon={<SaveAltIcon />}
              sx={{ color: 'text.primary', borderColor: 'rgba(255, 255, 255, 0.3)' }}
            >
              Export
            </Button>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={handleCreateOrder}
              sx={{
                background: 'linear-gradient(45deg, #EC2227, #FF5757)',
                '&:hover': {
                  background: 'linear-gradient(45deg, #B71C1C, #EC2227)'
                }
              }}
            >
              Create Order
            </Button>
          </Stack>
        </Stack>

        {/* Filters */}
        <GlassCard>
          <Stack direction="row" spacing={2} alignItems="center">
            <TextField
              placeholder="Search orders..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ color: 'text.secondary' }} />
                  </InputAdornment>
                )
              }}
              sx={{ flex: 1 }}
            />
            <FormControl sx={{ minWidth: 120 }}>
              <InputLabel>Status</InputLabel>
              <Select
                value={statusFilter}
                label="Status"
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <MenuItem value="All">All Status</MenuItem>
                {Object.values(OrderStatus).map(status => (
                  <MenuItem key={status} value={status}>{status}</MenuItem>
                ))}
              </Select>
            </FormControl>
            <FormControl sx={{ minWidth: 120 }}>
              <InputLabel>Type</InputLabel>
              <Select
                value={typeFilter}
                label="Type"
                onChange={(e) => setTypeFilter(e.target.value)}
              >
                <MenuItem value="All">All Types</MenuItem>
                {Object.values(OrderType).map(type => (
                  <MenuItem key={type} value={type}>{type}</MenuItem>
                ))}
              </Select>
            </FormControl>
          </Stack>
        </GlassCard>

        {/* Data Table */}
        <GlassCard>
          <StyledDataGrid
            rows={filteredOrders}
            columns={columns}
            initialState={{
              pagination: { paginationModel: { pageSize: 10 } }
            }}
            pageSizeOptions={[5, 10, 25]}
            disableRowSelectionOnClick
            autoHeight
          />
        </GlassCard>
      </Stack>

      {/* Create Order Dialog */}
      <Dialog
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        maxWidth="sm"
        fullWidth
        PaperProps={{
          sx: {
            background: 'rgba(255, 255, 255, 0.05)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(255, 255, 255, 0.1)'
          }
        }}
      >
        <DialogTitle sx={{ color: 'text.primary' }}>
          Create New Order
        </DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <Autocomplete
              options={mockInventoryData.parts}
              getOptionLabel={(option) => `${option.partNumber} - ${option.name}`}
              onChange={(_, value) => handlePartSelect(value)}
              renderInput={(params) => (
                <TextField
                  {...params}
                  label="Select Part"
                  required
                />
              )}
            />
            <TextField
              label="Quantity"
              type="number"
              value={formData.quantity}
              onChange={(e) => setFormData({ ...formData, quantity: Number(e.target.value) })}
              fullWidth
              required
              inputProps={{ min: 1 }}
            />
            <FormControl fullWidth>
              <InputLabel>Order Type</InputLabel>
              <Select
                value={formData.orderType}
                label="Order Type"
                onChange={(e) => setFormData({ ...formData, orderType: e.target.value as OrderType })}
              >
                {Object.values(OrderType).map(type => (
                  <MenuItem key={type} value={type}>{type}</MenuItem>
                ))}
              </Select>
            </FormControl>
            <TextField
              label="Notes"
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              fullWidth
              multiline
              rows={3}
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)} sx={{ color: 'text.secondary' }}>
            Cancel
          </Button>
          <Button
            onClick={handleSaveOrder}
            variant="contained"
            disabled={!formData.partId}
            sx={{
              background: 'linear-gradient(45deg, #EC2227, #FF5757)',
              '&:hover': {
                background: 'linear-gradient(45deg, #B71C1C, #EC2227)'
              }
            }}
          >
            Create Order
          </Button>
        </DialogActions>
      </Dialog>
    </PageContainer>
  );
};

export default OrdersPage;