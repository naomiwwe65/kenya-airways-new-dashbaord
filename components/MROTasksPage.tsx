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
  Autocomplete,
  List,
  ListItem,
  ListItemText,
  IconButton
} from '@mui/material';
import { DataGrid, GridColDef, GridActionsCellItem } from '@mui/x-data-grid';
import { styled } from '@mui/material/styles';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import SearchIcon from '@mui/icons-material/Search';
import SaveAltIcon from '@mui/icons-material/SaveAlt';
import DeleteIcon from '@mui/icons-material/Delete';
import BuildIcon from '@mui/icons-material/Build';

import { mockMROTasksData, mockInventoryData, TaskStatus } from '../data/extendedMockData';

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

const StyledDataGrid = styled(DataGrid)(({ theme }) => ({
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

interface PartUsage {
  partId: string;
  partNumber: string;
  quantity: number;
}

interface MROTask {
  id: string;
  taskId: string;
  title: string;
  aircraftRegistration: string;
  assignedEngineer: string;
  description: string;
  maintenanceDate: string;
  estimatedDuration: number;
  status: TaskStatus;
  priority: 'Low' | 'Medium' | 'High';
  partsUsed: PartUsage[];
  createdDate: string;
}

const MROTasksPage: React.FC = () => {
  const [tasks, setTasks] = useState<MROTask[]>(mockMROTasksData.tasks);
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [engineerFilter, setEngineerFilter] = useState<string>('All');
  const [openDialog, setOpenDialog] = useState(false);
  const [openPartsDialog, setOpenPartsDialog] = useState(false);
  const [selectedTask, setSelectedTask] = useState<MROTask | null>(null);
  const [editingTask, setEditingTask] = useState<MROTask | null>(null);
  const [formData, setFormData] = useState({
    title: '',
    aircraftRegistration: '',
    assignedEngineer: '',
    description: '',
    maintenanceDate: '',
    estimatedDuration: 4,
    priority: 'Medium' as 'Low' | 'Medium' | 'High'
  });
  const [newPartUsage, setNewPartUsage] = useState<PartUsage[]>([]);
  const [selectedPart, setSelectedPart] = useState<any>(null);
  const [partQuantity, setPartQuantity] = useState(1);

  const getStatusColor = (status: TaskStatus) => {
    switch (status) {
      case TaskStatus.COMPLETED:
        return 'success';
      case TaskStatus.IN_PROGRESS:
        return 'info';
      case TaskStatus.DELAYED:
        return 'error';
      case TaskStatus.ON_HOLD:
        return 'warning';
      default:
        return 'default';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High':
        return 'error';
      case 'Medium':
        return 'warning';
      case 'Low':
        return 'success';
      default:
        return 'default';
    }
  };

  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         task.taskId.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         task.aircraftRegistration.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'All' || task.status === statusFilter;
    const matchesEngineer = engineerFilter === 'All' || task.assignedEngineer === engineerFilter;
    return matchesSearch && matchesStatus && matchesEngineer;
  });

  const handleCreateTask = () => {
    setEditingTask(null);
    setFormData({
      title: '',
      aircraftRegistration: '',
      assignedEngineer: '',
      description: '',
      maintenanceDate: '',
      estimatedDuration: 4,
      priority: 'Medium'
    });
    setOpenDialog(true);
  };

  const handleEditTask = (task: MROTask) => {
    setEditingTask(task);
    setFormData({
      title: task.title,
      aircraftRegistration: task.aircraftRegistration,
      assignedEngineer: task.assignedEngineer,
      description: task.description,
      maintenanceDate: task.maintenanceDate.split('T')[0],
      estimatedDuration: task.estimatedDuration,
      priority: task.priority
    });
    setOpenDialog(true);
  };

  const handleLogParts = (task: MROTask) => {
    setSelectedTask(task);
    setNewPartUsage([...task.partsUsed]);
    setOpenPartsDialog(true);
  };

  const handleSaveTask = () => {
    if (editingTask) {
      setTasks(tasks.map(task => 
        task.id === editingTask.id 
          ? {
              ...task,
              ...formData,
              maintenanceDate: new Date(formData.maintenanceDate).toISOString()
            }
          : task
      ));
    } else {
      const newTask: MROTask = {
        id: `task-${Date.now()}`,
        taskId: `MRO-${String(tasks.length + 1).padStart(4, '0')}`,
        ...formData,
        maintenanceDate: new Date(formData.maintenanceDate).toISOString(),
        status: TaskStatus.IN_PROGRESS,
        partsUsed: [],
        createdDate: new Date().toISOString()
      };
      setTasks([...tasks, newTask]);
    }
    setOpenDialog(false);
  };

  const handleAddPartUsage = () => {
    if (selectedPart && partQuantity > 0) {
      const newUsage: PartUsage = {
        partId: selectedPart.id,
        partNumber: selectedPart.partNumber,
        quantity: partQuantity
      };
      setNewPartUsage([...newPartUsage, newUsage]);
      setSelectedPart(null);
      setPartQuantity(1);
    }
  };

  const handleRemovePartUsage = (index: number) => {
    setNewPartUsage(newPartUsage.filter((_, i) => i !== index));
  };

  const handleSavePartsUsage = () => {
    if (selectedTask) {
      setTasks(tasks.map(task => 
        task.id === selectedTask.id 
          ? { ...task, partsUsed: newPartUsage }
          : task
      ));
    }
    setOpenPartsDialog(false);
  };

  const columns: GridColDef[] = [
    { field: 'taskId', headerName: 'Task ID', width: 100 },
    { field: 'title', headerName: 'Title', width: 200 },
    { field: 'aircraftRegistration', headerName: 'Aircraft', width: 100 },
    { field: 'assignedEngineer', headerName: 'Engineer', width: 140 },
    {
      field: 'maintenanceDate',
      headerName: 'Maintenance Date',
      width: 140,
      renderCell: (params) => formatDate(params.value)
    },
    {
      field: 'estimatedDuration',
      headerName: 'Duration (hrs)',
      width: 120,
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
      field: 'priority',
      headerName: 'Priority',
      width: 100,
      renderCell: (params) => (
        <Chip
          label={params.value}
          color={getPriorityColor(params.value)}
          size="small"
          variant="outlined"
        />
      )
    },
    {
      field: 'actions',
      type: 'actions',
      headerName: 'Actions',
      width: 150,
      getActions: (params) => [
        <GridActionsCellItem
          icon={<EditIcon />}
          label="Edit"
          onClick={() => handleEditTask(params.row)}
        />,
        <GridActionsCellItem
          icon={<BuildIcon />}
          label="Log Parts"
          onClick={() => handleLogParts(params.row)}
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
            MRO Tasks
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
              onClick={handleCreateTask}
              sx={{
                background: 'linear-gradient(45deg, #EC2227, #FF5757)',
                '&:hover': {
                  background: 'linear-gradient(45deg, #B71C1C, #EC2227)'
                }
              }}
            >
              Create Task
            </Button>
          </Stack>
        </Stack>

        {/* Filters */}
        <GlassCard>
          <Stack direction="row" spacing={2} alignItems="center">
            <TextField
              placeholder="Search tasks..."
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
                {Object.values(TaskStatus).map(status => (
                  <MenuItem key={status} value={status}>{status}</MenuItem>
                ))}
              </Select>
            </FormControl>
            <FormControl sx={{ minWidth: 150 }}>
              <InputLabel>Engineer</InputLabel>
              <Select
                value={engineerFilter}
                label="Engineer"
                onChange={(e) => setEngineerFilter(e.target.value)}
              >
                <MenuItem value="All">All Engineers</MenuItem>
                {mockMROTasksData.engineers.map(engineer => (
                  <MenuItem key={engineer} value={engineer}>{engineer}</MenuItem>
                ))}
              </Select>
            </FormControl>
          </Stack>
        </GlassCard>

        {/* Data Table */}
        <GlassCard>
          <StyledDataGrid
            rows={filteredTasks}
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

      {/* Create/Edit Task Dialog */}
      <Dialog
        open={openDialog}
        onClose={() => setOpenDialog(false)}
        maxWidth="md"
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
          {editingTask ? 'Edit Task' : 'Create New Task'}
        </DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <TextField
              label="Task Title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              fullWidth
              required
            />
            <Stack direction="row" spacing={2}>
              <Autocomplete
                options={mockMROTasksData.aircraft}
                value={formData.aircraftRegistration}
                onChange={(_, value) => setFormData({ ...formData, aircraftRegistration: value || '' })}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Aircraft Registration"
                    required
                  />
                )}
                sx={{ flex: 1 }}
              />
              <Autocomplete
                options={mockMROTasksData.engineers}
                value={formData.assignedEngineer}
                onChange={(_, value) => setFormData({ ...formData, assignedEngineer: value || '' })}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Assigned Engineer"
                    required
                  />
                )}
                sx={{ flex: 1 }}
              />
            </Stack>
            <TextField
              label="Description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              fullWidth
              multiline
              rows={3}
              required
            />
            <Stack direction="row" spacing={2}>
              <TextField
                label="Maintenance Date"
                type="date"
                value={formData.maintenanceDate}
                onChange={(e) => setFormData({ ...formData, maintenanceDate: e.target.value })}
                InputLabelProps={{ shrink: true }}
                fullWidth
                required
              />
              <TextField
                label="Estimated Duration (hours)"
                type="number"
                value={formData.estimatedDuration}
                onChange={(e) => setFormData({ ...formData, estimatedDuration: Number(e.target.value) })}
                fullWidth
                required
                inputProps={{ min: 1 }}
              />
            </Stack>
            <FormControl fullWidth>
              <InputLabel>Priority</InputLabel>
              <Select
                value={formData.priority}
                label="Priority"
                onChange={(e) => setFormData({ ...formData, priority: e.target.value as 'Low' | 'Medium' | 'High' })}
              >
                <MenuItem value="Low">Low</MenuItem>
                <MenuItem value="Medium">Medium</MenuItem>
                <MenuItem value="High">High</MenuItem>
              </Select>
            </FormControl>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)} sx={{ color: 'text.secondary' }}>
            Cancel
          </Button>
          <Button
            onClick={handleSaveTask}
            variant="contained"
            sx={{
              background: 'linear-gradient(45deg, #EC2227, #FF5757)',
              '&:hover': {
                background: 'linear-gradient(45deg, #B71C1C, #EC2227)'
              }
            }}
          >
            {editingTask ? 'Update' : 'Create'} Task
          </Button>
        </DialogActions>
      </Dialog>

      {/* Parts Usage Dialog */}
      <Dialog
        open={openPartsDialog}
        onClose={() => setOpenPartsDialog(false)}
        maxWidth="md"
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
          Log Parts Usage - {selectedTask?.taskId}
        </DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            <Stack direction="row" spacing={2} alignItems="center">
              <Autocomplete
                options={mockInventoryData.parts}
                getOptionLabel={(option) => `${option.partNumber} - ${option.name}`}
                value={selectedPart}
                onChange={(_, value) => setSelectedPart(value)}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Select Part"
                  />
                )}
                sx={{ flex: 1 }}
              />
              <TextField
                label="Quantity"
                type="number"
                value={partQuantity}
                onChange={(e) => setPartQuantity(Number(e.target.value))}
                inputProps={{ min: 1 }}
                sx={{ width: 120 }}
              />
              <Button
                onClick={handleAddPartUsage}
                variant="contained"
                disabled={!selectedPart}
                sx={{
                  background: 'linear-gradient(45deg, #EC2227, #FF5757)',
                  '&:hover': {
                    background: 'linear-gradient(45deg, #B71C1C, #EC2227)'
                  }
                }}
              >
                Add
              </Button>
            </Stack>
            
            <Typography variant="h6" sx={{ color: 'text.primary', mt: 2 }}>
              Parts Used:
            </Typography>
            <List>
              {newPartUsage.map((usage, index) => (
                <ListItem
                  key={index}
                  sx={{
                    background: 'rgba(255, 255, 255, 0.05)',
                    borderRadius: '8px',
                    mb: 1
                  }}
                  secondaryAction={
                    <IconButton
                      edge="end"
                      onClick={() => handleRemovePartUsage(index)}
                      sx={{ color: 'error.main' }}
                    >
                      <DeleteIcon />
                    </IconButton>
                  }
                >
                  <ListItemText
                    primary={`${usage.partNumber} - Quantity: ${usage.quantity}`}
                    sx={{ color: 'text.primary' }}
                  />
                </ListItem>
              ))}
            </List>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenPartsDialog(false)} sx={{ color: 'text.secondary' }}>
            Cancel
          </Button>
          <Button
            onClick={handleSavePartsUsage}
            variant="contained"
            sx={{
              background: 'linear-gradient(45deg, #EC2227, #FF5757)',
              '&:hover': {
                background: 'linear-gradient(45deg, #B71C1C, #EC2227)'
              }
            }}
          >
            Save Parts Usage
          </Button>
        </DialogActions>
      </Dialog>
    </PageContainer>
  );
};

export default MROTasksPage;