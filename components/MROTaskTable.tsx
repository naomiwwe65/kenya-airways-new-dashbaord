import React, { useState, useEffect } from 'react';
import {
  Box,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Button,
  Chip,
  InputAdornment,
  Paper,
  Collapse,
  Stack,
  Typography,
  IconButton
} from '@mui/material';
import { DataGrid, GridColDef, GridSortModel } from '@mui/x-data-grid';
import { styled } from '@mui/material/styles';
import SearchIcon from '@mui/icons-material/Search';
import FilterListIcon from '@mui/icons-material/FilterList';
import ClearIcon from '@mui/icons-material/Clear';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import { Progress, Category, Subcategory } from '../data/mroJobTrackerMockData';

const GlassCard = styled(Paper)(({ theme }) => ({
  background: 'rgba(255, 255, 255, 0.05)',
  backdropFilter: 'blur(20px)',
  border: '1px solid rgba(255, 255, 255, 0.1)',
  borderRadius: '16px',
  padding: theme.spacing(2)
}));

const StyledDataGrid = styled(DataGrid)(({ theme }) => ({
  border: 'none',
  color: theme.palette.text.primary,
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
    borderColor: 'rgba(255, 255, 255, 0.1)',
    '& .MuiDataGrid-columnHeaderTitle': {
      fontWeight: 600
    }
  },
  '& .MuiDataGrid-row': {
    '&:hover': {
      backgroundColor: 'rgba(255, 255, 255, 0.05)'
    }
  },
  '& .MuiDataGrid-footerContainer': {
    borderColor: 'rgba(255, 255, 255, 0.1)',
    color: theme.palette.text.primary
  },
  '& .MuiTablePagination-root': {
    color: theme.palette.text.primary
  }
}));

const StyledTextField = styled(TextField)(({ theme }) => ({
  '& .MuiOutlinedInput-root': {
    background: 'rgba(255, 255, 255, 0.05)',
    '& fieldset': {
      borderColor: 'rgba(255, 255, 255, 0.2)'
    },
    '&:hover fieldset': {
      borderColor: 'rgba(255, 255, 255, 0.3)'
    },
    '&.Mui-focused fieldset': {
      borderColor: theme.palette.primary.main
    }
  },
  '& .MuiInputLabel-root': {
    color: theme.palette.text.secondary
  },
  '& .MuiInputBase-input': {
    color: theme.palette.text.primary
  }
}));

interface MROTaskItem {
  id: string;
  customer: string;
  part_number: string;
  description: string;
  serial_number: string;
  date_delivered: string;
  work_requested: string;
  progress: Progress;
  location: string;
  expected_release_date: string;
  remarks: string;
  category: Category;
  subcategory: Subcategory;
}

interface MROTaskTableProps {
  data: MROTaskItem[];
  loading?: boolean;
}

const CATEGORIES = Object.values(Category);
const SUBCATEGORIES = Object.values(Subcategory);
const PROGRESS_OPTIONS = Object.values(Progress);

const MROTaskTable: React.FC<MROTaskTableProps> = ({ data, loading = false }) => {
  const [items, setItems] = useState<MROTaskItem[]>(data);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | ''>('');
  const [selectedSubcategory, setSelectedSubcategory] = useState<Subcategory | ''>('');
  const [selectedProgress, setSelectedProgress] = useState<Progress | ''>('');
  const [showFilters, setShowFilters] = useState(false);
  const [sortModel, setSortModel] = useState<GridSortModel>([]);

  useEffect(() => {
    setItems(data);
  }, [data]);

  const getProgressBadgeColor = (progress: Progress) => {
    switch (progress) {
      case Progress.CLOSED:
        return 'success';
      case Progress.WIP:
        return 'warning';
      case Progress.ON_PROGRESS:
        return 'info';
      case Progress.PENDING:
        return 'default';
      default:
        return 'default';
    }
  };

  const handleClearSearch = () => {
    setSearchQuery('');
  };

  const handleClearFilters = () => {
    setSelectedCategory('');
    setSelectedSubcategory('');
    setSelectedProgress('');
  };

  const filteredItems = items.filter(item => {
    if (selectedCategory && item.category !== selectedCategory) {
      return false;
    }
    if (selectedSubcategory && item.subcategory !== selectedSubcategory) {
      return false;
    }
    if (selectedProgress && item.progress !== selectedProgress) {
      return false;
    }
    if (!searchQuery) return true;

    const query = searchQuery.toLowerCase();
    return (
      item.customer.toLowerCase().includes(query) ||
      item.part_number.toLowerCase().includes(query) ||
      item.description.toLowerCase().includes(query) ||
      item.serial_number.toLowerCase().includes(query) ||
      item.progress.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query) ||
      item.subcategory.toLowerCase().includes(query) ||
      item.work_requested.toLowerCase().includes(query) ||
      item.remarks.toLowerCase().includes(query)
    );
  });

  const columns: GridColDef[] = [
    { field: 'customer', headerName: 'Customer', width: 150 },
    { 
      field: 'part_number', 
      headerName: 'Part Number', 
      width: 130,
      renderCell: (params) => (
        <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>
          {params.value}
        </Typography>
      )
    },
    { 
      field: 'description', 
      headerName: 'Description', 
      width: 200,
      renderCell: (params) => (
        <Typography 
          variant="body2" 
          sx={{ 
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap'
          }}
        >
          {params.value}
        </Typography>
      )
    },
    { 
      field: 'serial_number', 
      headerName: 'Serial Number', 
      width: 130,
      renderCell: (params) => (
        <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>
          {params.value}
        </Typography>
      )
    },
    { field: 'date_delivered', headerName: 'Date Delivered', width: 130 },
    { 
      field: 'work_requested', 
      headerName: 'Work Requested', 
      width: 200,
      renderCell: (params) => (
        <Typography 
          variant="body2" 
          sx={{ 
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap'
          }}
        >
          {params.value}
        </Typography>
      )
    },
    {
      field: 'progress',
      headerName: 'Progress',
      width: 120,
      renderCell: (params) => (
        <Chip
          label={params.value}
          color={getProgressBadgeColor(params.value)}
          size="small"
          variant="outlined"
        />
      )
    },
    { field: 'location', headerName: 'Location', width: 120 },
    { field: 'expected_release_date', headerName: 'Expected Release', width: 140 },
    { 
      field: 'remarks', 
      headerName: 'Remarks', 
      width: 200,
      renderCell: (params) => (
        <Typography 
          variant="body2" 
          sx={{ 
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap'
          }}
        >
          {params.value}
        </Typography>
      )
    },
    { field: 'category', headerName: 'Category', width: 150 }
  ];

  if (loading) {
    return (
      <GlassCard>
        <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
          <Typography variant="body1" sx={{ color: 'text.secondary' }}>
            Loading MRO tasks...
          </Typography>
        </Box>
      </GlassCard>
    );
  }

  return (
    <Stack spacing={2}>
      {/* Search and Filter Controls */}
      <GlassCard>
        <Stack direction="row" spacing={2} alignItems="center">
          <StyledTextField
            placeholder="Search items... (Ctrl+F)"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon sx={{ color: 'text.secondary' }} />
                </InputAdornment>
              ),
              endAdornment: searchQuery && (
                <InputAdornment position="end">
                  <IconButton onClick={handleClearSearch} size="small">
                    <ClearIcon sx={{ color: 'text.secondary' }} />
                  </IconButton>
                </InputAdornment>
              )
            }}
            sx={{ flex: 1 }}
          />
          <Button
            onClick={() => setShowFilters(!showFilters)}
            startIcon={<FilterListIcon />}
            endIcon={showFilters ? <ExpandLessIcon /> : <ExpandMoreIcon />}
            variant="outlined"
            sx={{
              color: 'text.primary',
              borderColor: 'rgba(255, 255, 255, 0.3)',
              '&:hover': {
                borderColor: 'rgba(255, 255, 255, 0.5)',
                background: 'rgba(255, 255, 255, 0.05)'
              }
            }}
          >
            Filters
          </Button>
        </Stack>

        <Collapse in={showFilters}>
          <Stack direction="row" spacing={2} sx={{ mt: 2 }} alignItems="center">
            <FormControl sx={{ minWidth: 150 }}>
              <InputLabel sx={{ color: 'text.secondary' }}>Category</InputLabel>
              <Select
                value={selectedCategory}
                label="Category"
                onChange={(e) => setSelectedCategory(e.target.value as Category)}
                sx={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  '& .MuiOutlinedInput-notchedOutline': {
                    borderColor: 'rgba(255, 255, 255, 0.2)'
                  },
                  color: 'text.primary'
                }}
              >
                <MenuItem value="">All Categories</MenuItem>
                {CATEGORIES.map((category) => (
                  <MenuItem key={category} value={category}>
                    {category}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControl sx={{ minWidth: 150 }}>
              <InputLabel sx={{ color: 'text.secondary' }}>Subcategory</InputLabel>
              <Select
                value={selectedSubcategory}
                label="Subcategory"
                onChange={(e) => setSelectedSubcategory(e.target.value as Subcategory)}
                sx={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  '& .MuiOutlinedInput-notchedOutline': {
                    borderColor: 'rgba(255, 255, 255, 0.2)'
                  },
                  color: 'text.primary'
                }}
              >
                <MenuItem value="">All Subcategories</MenuItem>
                {SUBCATEGORIES.map((subcategory) => (
                  <MenuItem key={subcategory} value={subcategory}>
                    {subcategory}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            <FormControl sx={{ minWidth: 150 }}>
              <InputLabel sx={{ color: 'text.secondary' }}>Progress</InputLabel>
              <Select
                value={selectedProgress}
                label="Progress"
                onChange={(e) => setSelectedProgress(e.target.value as Progress)}
                sx={{
                  background: 'rgba(255, 255, 255, 0.05)',
                  '& .MuiOutlinedInput-notchedOutline': {
                    borderColor: 'rgba(255, 255, 255, 0.2)'
                  },
                  color: 'text.primary'
                }}
              >
                <MenuItem value="">All Progress</MenuItem>
                {PROGRESS_OPTIONS.map((progress) => (
                  <MenuItem key={progress} value={progress}>
                    {progress}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            {(selectedCategory || selectedSubcategory || selectedProgress) && (
              <Button
                onClick={handleClearFilters}
                variant="text"
                sx={{ color: 'error.main' }}
              >
                Clear Filters
              </Button>
            )}
          </Stack>
        </Collapse>
      </GlassCard>

      {/* Search Results Info */}
      {searchQuery && (
        <Typography variant="body2" sx={{ color: 'text.secondary', px: 1 }}>
          Found {filteredItems.length} item{filteredItems.length !== 1 ? 's' : ''} matching "{searchQuery}"
        </Typography>
      )}

      {/* Data Table */}
      <GlassCard>
        {filteredItems.length > 0 ? (
          <StyledDataGrid
            rows={filteredItems}
            columns={columns}
            initialState={{
              pagination: { paginationModel: { pageSize: 10 } }
            }}
            pageSizeOptions={[5, 10, 25, 50]}
            sortModel={sortModel}
            onSortModelChange={setSortModel}
            disableRowSelectionOnClick
            autoHeight
            sx={{ minHeight: 400 }}
          />
        ) : (
          <Box sx={{ textAlign: 'center', py: 8 }}>
            <SearchIcon sx={{ fontSize: 48, color: 'text.disabled', mb: 2 }} />
            <Typography variant="h6" sx={{ color: 'text.primary', mb: 1 }}>
              No items found {searchQuery ? `matching "${searchQuery}"` : ''}
            </Typography>
            {searchQuery && (
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                Try adjusting your search term or filters
              </Typography>
            )}
          </Box>
        )}
      </GlassCard>
    </Stack>
  );
};

export default MROTaskTable;