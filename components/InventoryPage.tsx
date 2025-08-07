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
  IconButton,
  InputAdornment,
  Paper
} from '@mui/material';
import { DataGrid, GridColDef, GridActionsCellItem } from '@mui/x-data-grid/DataGrid';
import { styled } from '@mui/material/styles';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import SearchIcon from '@mui/icons-material/Search';
import FilterListIcon from '@mui/icons-material/FilterList';
import SaveAltIcon from '@mui/icons-material/SaveAlt';

import { mockInventoryData } from '../data/extendedMockData';
import { PartCategory, StockStatus } from '../data/dashboardMockData';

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

interface Part {
  id: string;
  partNumber: string;
  name: string;
  category: PartCategory;
  currentStock: number;
  minimumStock: number;
  status: StockStatus;
  unitPrice: number;
  supplier: string;
  location: string;
  lastUpdated: string;
}

const InventoryPage: React.FC = () => {
  const [parts, setParts] = useState<Part[]>(mockInventoryData.parts);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [openDialog, setOpenDialog] = useState(false);
  const [editingPart, setEditingPart] = useState<Part | null>(null);
  const [formData, setFormData] = useState({
    partNumber: '',
    name: '',
    category: PartCategory.ENGINE_COMPONENTS,
    currentStock: 0,
    minimumStock: 0,
    unitPrice: 0,
    supplier: '',
    location: ''
  });

  const getStatusColor = (status: StockStatus) => {
    switch (status) {
      case StockStatus.IN_STOCK:
        return 'success';
      case StockStatus.LOW_STOCK:
        return 'warning';
      case StockStatus.OUT_OF_STOCK:
        return 'error';
      default:
        return 'default';
    }
  };

  const formatCurrency = (amount: number): string => {
    return new Intl.NumberFormat('en-KE', {
      style: 'currency',
      currency: 'KES'
    }).format(amount);
  };

  const filteredParts = parts.filter(part => {
    const matchesSearch = part.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         part.partNumber.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === 'All' || part.category === categoryFilter;
    const matchesStatus = statusFilter === 'All' || part.status === statusFilter;
    return matchesSearch && matchesCategory && matchesStatus;
  });

  const handleAddPart = () => {
    setEditingPart(null);
    setFormData({
      partNumber: '',
      name: '',
      category: PartCategory.ENGINE_COMPONENTS,
      currentStock: 0,
      minimumStock: 0,
      unitPrice: 0,
      supplier: '',
      location: ''
    });
    setOpenDialog(true);
  };

  const handleEditPart = (part: Part) => {
    setEditingPart(part);
    setFormData({
      partNumber: part.partNumber,
      name: part.name,
      category: part.category,
      currentStock: part.currentStock,
      minimumStock: part.minimumStock,
      unitPrice: part.unitPrice,
      supplier: part.supplier,
      location: part.location
    });
    setOpenDialog(true);
  };

  const handleDeletePart = (id: string) => {
    setParts(parts.filter(part => part.id !== id));
  };

  const handleSavePart = () => {
    const getStatus = (current: number, minimum: number): StockStatus => {
      if (current === 0) return StockStatus.OUT_OF_STOCK;
      if (current <= minimum) return StockStatus.LOW_STOCK;
      return StockStatus.IN_STOCK;
    };

    if (editingPart) {
      setParts(parts.map(part => 
        part.id === editingPart.id 
          ? {
              ...part,
              ...formData,
              status: getStatus(formData.currentStock, formData.minimumStock),
              lastUpdated: new Date().toISOString()
            }
          : part
      ));
    } else {
      const newPart: Part = {
        id: `part-${Date.now()}`,
        ...formData,
        status: getStatus(formData.currentStock, formData.minimumStock),
        lastUpdated: new Date().toISOString()
      };
      setParts([...parts, newPart]);
    }
    setOpenDialog(false);
  };

  const columns: GridColDef[] = [
    { field: 'partNumber', headerName: 'Part Number', width: 130 },
    { field: 'name', headerName: 'Part Name', width: 200 },
    { field: 'category', headerName: 'Category', width: 150 },
    { 
      field: 'currentStock', 
      headerName: 'Current Stock', 
      width: 120,
      type: 'number'
    },
    { 
      field: 'minimumStock', 
      headerName: 'Min Stock', 
      width: 100,
      type: 'number'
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
    {
      field: 'unitPrice',
      headerName: 'Unit Price',
      width: 120,
      renderCell: (params) => formatCurrency(params.value)
    },
    { field: 'supplier', headerName: 'Supplier', width: 150 },
    { field: 'location', headerName: 'Location', width: 120 },
    {
      field: 'actions',
      type: 'actions',
      headerName: 'Actions',
      width: 120,
      getActions: (params) => [
        <GridActionsCellItem
          icon={<EditIcon />}
          label="Edit"
          onClick={() => handleEditPart(params.row)}
        />,
        <GridActionsCellItem
          icon={<DeleteIcon />}
          label="Delete"
          onClick={() => handleDeletePart(params.id as string)}
        />
      ]
    }
  ];

  return (
    <PageContainer>
      <Stack spacing={3}>
        {/* Header */}
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography variant="h4" sx={{ fontWeight: 700, color: 'text.primary' }}>
            Inventory Management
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
              onClick={handleAddPart}
              sx={{
                background: 'linear-gradient(45deg, #EC2227, #FF5757)',
                '&:hover': {
                  background: 'linear-gradient(45deg, #B71C1C, #EC2227)'
                }
              }}
            >
              Add Part
            </Button>
          </Stack>
        </Stack>

        {/* Filters */}
        <GlassCard>
          <Stack direction="row" spacing={2} alignItems="center">
            <TextField
              placeholder="Search parts..."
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
            <FormControl sx={{ minWidth: 150 }}>
              <InputLabel>Category</InputLabel>
              <Select
                value={categoryFilter}
                label="Category"
                onChange={(e) => setCategoryFilter(e.target.value)}
              >
                <MenuItem value="All">All Categories</MenuItem>
                {Object.values(PartCategory).map(category => (
                  <MenuItem key={category} value={category}>{category}</MenuItem>
                ))}
              </Select>
            </FormControl>
            <FormControl sx={{ minWidth: 120 }}>
              <InputLabel>Status</InputLabel>
              <Select
                value={statusFilter}
                label="Status"
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <MenuItem value="All">All Status</MenuItem>
                {Object.values(StockStatus).map(status => (
                  <MenuItem key={status} value={status}>{status}</MenuItem>
                ))}
              </Select>
            </FormControl>
          </Stack>
        </GlassCard>

        {/* Data Table */}
        <GlassCard>
          <StyledDataGrid
            rows={filteredParts}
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

      {/* Add/Edit Dialog */}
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
          {editingPart ? 'Edit Part' : 'Add New Part'}
        </DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField
              label="Part Number"
              value={formData.partNumber}
              onChange={(e) => setFormData({ ...formData, partNumber: e.target.value })}
              fullWidth
              required
            />
            <TextField
              label="Part Name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              fullWidth
              required
            />
            <FormControl fullWidth>
              <InputLabel>Category</InputLabel>
              <Select
                value={formData.category}
                label="Category"
                onChange={(e) => setFormData({ ...formData, category: e.target.value as PartCategory })}
              >
                {Object.values(PartCategory).map(category => (
                  <MenuItem key={category} value={category}>{category}</MenuItem>
                ))}
              </Select>
            </FormControl>
            <Stack direction="row" spacing={2}>
              <TextField
                label="Current Stock"
                type="number"
                value={formData.currentStock}
                onChange={(e) => setFormData({ ...formData, currentStock: Number(e.target.value) })}
                fullWidth
                required
              />
              <TextField
                label="Minimum Stock"
                type="number"
                value={formData.minimumStock}
                onChange={(e) => setFormData({ ...formData, minimumStock: Number(e.target.value) })}
                fullWidth
                required
              />
            </Stack>
            <TextField
              label="Unit Price (KES)"
              type="number"
              value={formData.unitPrice}
              onChange={(e) => setFormData({ ...formData, unitPrice: Number(e.target.value) })}
              fullWidth
              required
            />
            <TextField
              label="Supplier"
              value={formData.supplier}
              onChange={(e) => setFormData({ ...formData, supplier: e.target.value })}
              fullWidth
              required
            />
            <TextField
              label="Location"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
              fullWidth
              required
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)} sx={{ color: 'text.secondary' }}>
            Cancel
          </Button>
          <Button
            onClick={handleSavePart}
            variant="contained"
            sx={{
              background: 'linear-gradient(45deg, #EC2227, #FF5757)',
              '&:hover': {
                background: 'linear-gradient(45deg, #B71C1C, #EC2227)'
              }
            }}
          >
            {editingPart ? 'Update' : 'Add'} Part
          </Button>
        </DialogActions>
      </Dialog>
    </PageContainer>
  );
};

export default InventoryPage;