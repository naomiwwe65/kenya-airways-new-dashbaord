import React, { useState, useCallback } from 'react';
import {
  Box,
  Typography,
  Button,
  Stack,
  Paper,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Chip,
  LinearProgress,
  Alert,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from '@mui/material';
import { DataGrid, GridColDef } from '@mui/x-data-grid';
import { styled } from '@mui/material/styles';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import DescriptionIcon from '@mui/icons-material/Description';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import ErrorIcon from '@mui/icons-material/Error';
import DownloadIcon from '@mui/icons-material/Download';
import VisibilityIcon from '@mui/icons-material/Visibility';

import { mockFileUploadData, FileType } from '../data/extendedMockData';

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

const DropZone = styled(Paper)(({ theme, isDragActive }: { theme: any; isDragActive: boolean }) => ({
  background: isDragActive 
    ? 'rgba(236, 34, 39, 0.1)' 
    : 'rgba(255, 255, 255, 0.05)',
  backdropFilter: 'blur(20px)',
  border: isDragActive 
    ? '2px dashed #EC2227' 
    : '2px dashed rgba(255, 255, 255, 0.3)',
  borderRadius: '16px',
  padding: theme.spacing(6),
  textAlign: 'center',
  cursor: 'pointer',
  transition: 'all 0.3s ease',
  '&:hover': {
    background: 'rgba(255, 255, 255, 0.08)',
    borderColor: 'rgba(255, 255, 255, 0.5)'
  }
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

interface FileUpload {
  id: string;
  fileName: string;
  fileSize: number;
  fileType: FileType;
  uploadDate: string;
  status: 'uploading' | 'validating' | 'ready' | 'imported' | 'error';
  rowCount?: number;
  errors?: string[];
}

const FileUploadPage: React.FC = () => {
  const [uploadHistory, setUploadHistory] = useState<FileUpload[]>(mockFileUploadData.uploadHistory);
  const [dragActive, setDragActive] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [previewData, setPreviewData] = useState<any[]>([]);
  const [openPreview, setOpenPreview] = useState(false);
  const [selectedFile, setSelectedFile] = useState<FileUpload | null>(null);

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const formatDate = (dateString: string): string => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'imported':
        return 'success';
      case 'ready':
        return 'info';
      case 'validating':
      case 'uploading':
        return 'warning';
      case 'error':
        return 'error';
      default:
        return 'default';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'imported':
        return <CheckCircleIcon sx={{ color: 'success.main' }} />;
      case 'error':
        return <ErrorIcon sx={{ color: 'error.main' }} />;
      default:
        return <DescriptionIcon sx={{ color: 'text.secondary' }} />;
    }
  };

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true);
    } else if (e.type === 'dragleave') {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFiles(e.dataTransfer.files);
    }
  }, []);

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      handleFiles(e.target.files);
    }
  };

  const handleFiles = (files: FileList) => {
    Array.from(files).forEach(file => {
      const fileType = file.name.endsWith('.xlsx') || file.name.endsWith('.xls') 
        ? FileType.EXCEL 
        : FileType.CSV;
      
      const newUpload: FileUpload = {
        id: `upload-${Date.now()}-${Math.random()}`,
        fileName: file.name,
        fileSize: file.size,
        fileType,
        uploadDate: new Date().toISOString(),
        status: 'uploading',
        rowCount: 0,
        errors: []
      };

      setUploadHistory(prev => [newUpload, ...prev]);

      // Simulate upload progress
      simulateUpload(newUpload.id);
    });
  };

  const simulateUpload = (uploadId: string) => {
    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.random() * 30;
      setUploadProgress(progress);
      
      if (progress >= 100) {
        clearInterval(interval);
        setUploadProgress(0);
        
        // Simulate validation
        setTimeout(() => {
          setUploadHistory(prev => prev.map(upload => 
            upload.id === uploadId 
              ? { 
                  ...upload, 
                  status: 'validating' as const
                }
              : upload
          ));
          
          // Simulate validation completion
          setTimeout(() => {
            const hasErrors = Math.random() > 0.7; // 30% chance of errors
            setUploadHistory(prev => prev.map(upload => 
              upload.id === uploadId 
                ? { 
                    ...upload, 
                    status: hasErrors ? 'error' as const : 'ready' as const,
                    rowCount: Math.floor(Math.random() * 500) + 50,
                    errors: hasErrors ? ['Sample validation error'] : []
                  }
                : upload
            ));
          }, 2000);
        }, 1000);
      }
    }, 200);
  };

  const handlePreview = (file: FileUpload) => {
    // Generate mock preview data
    const mockData = Array.from({ length: 10 }, (_, index) => ({
      id: index + 1,
      partNumber: `PART-${String(index + 1).padStart(3, '0')}`,
      name: `Sample Part ${index + 1}`,
      category: 'Engine Components',
      currentStock: Math.floor(Math.random() * 100),
      minimumStock: Math.floor(Math.random() * 20),
      unitPrice: Math.floor(Math.random() * 50000) + 5000
    }));
    
    setPreviewData(mockData);
    setSelectedFile(file);
    setOpenPreview(true);
  };

  const handleImport = (uploadId: string) => {
    setUploadHistory(prev => prev.map(upload => 
      upload.id === uploadId 
        ? { ...upload, status: 'imported' as const }
        : upload
    ));
  };

  const downloadTemplate = (type: 'excel' | 'csv') => {
    // In a real app, this would download an actual template file
    const link = document.createElement('a');
    link.href = '#';
    link.download = `inventory_template.${type === 'excel' ? 'xlsx' : 'csv'}`;
    link.click();
  };

  const columns: GridColDef[] = [
    { field: 'fileName', headerName: 'File Name', width: 250 },
    {
      field: 'fileSize',
      headerName: 'File Size',
      width: 120,
      renderCell: (params) => formatFileSize(params.value)
    },
    {
      field: 'fileType',
      headerName: 'Type',
      width: 100,
      renderCell: (params) => (
        <Chip
          label={params.value.toUpperCase()}
          size="small"
          variant="outlined"
          color="info"
        />
      )
    },
    {
      field: 'uploadDate',
      headerName: 'Upload Date',
      width: 180,
      renderCell: (params) => formatDate(params.value)
    },
    {
      field: 'status',
      headerName: 'Status',
      width: 120,
      renderCell: (params) => (
        <Chip
          label={params.value.charAt(0).toUpperCase() + params.value.slice(1)}
          color={getStatusColor(params.value)}
          size="small"
          variant="outlined"
        />
      )
    },
    {
      field: 'rowCount',
      headerName: 'Rows',
      width: 100,
      renderCell: (params) => params.value || '-'
    },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 200,
      renderCell: (params) => (
        <Stack direction="row" spacing={1}>
          {params.row.status === 'ready' && (
            <>
              <Button
                size="small"
                startIcon={<VisibilityIcon />}
                onClick={() => handlePreview(params.row)}
              >
                Preview
              </Button>
              <Button
                size="small"
                variant="contained"
                onClick={() => handleImport(params.id as string)}
                sx={{
                  background: 'linear-gradient(45deg, #EC2227, #FF5757)',
                  '&:hover': {
                    background: 'linear-gradient(45deg, #B71C1C, #EC2227)'
                  }
                }}
              >
                Import
              </Button>
            </>
          )}
        </Stack>
      )
    }
  ];

  const previewColumns: GridColDef[] = [
    { field: 'partNumber', headerName: 'Part Number', width: 130 },
    { field: 'name', headerName: 'Part Name', width: 200 },
    { field: 'category', headerName: 'Category', width: 150 },
    { field: 'currentStock', headerName: 'Current Stock', width: 120, type: 'number' },
    { field: 'minimumStock', headerName: 'Min Stock', width: 100, type: 'number' },
    { field: 'unitPrice', headerName: 'Unit Price', width: 120, type: 'number' }
  ];

  return (
    <PageContainer>
      <Stack spacing={3}>
        {/* Header */}
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography variant="h4" sx={{ fontWeight: 700, color: 'text.primary' }}>
            File Upload & Import
          </Typography>
          <Stack direction="row" spacing={2}>
            <Button
              variant="outlined"
              startIcon={<DownloadIcon />}
              onClick={() => downloadTemplate('excel')}
              sx={{ color: 'text.primary', borderColor: 'rgba(255, 255, 255, 0.3)' }}
            >
              Excel Template
            </Button>
            <Button
              variant="outlined"
              startIcon={<DownloadIcon />}
              onClick={() => downloadTemplate('csv')}
              sx={{ color: 'text.primary', borderColor: 'rgba(255, 255, 255, 0.3)' }}
            >
              CSV Template
            </Button>
          </Stack>
        </Stack>

        {/* Upload Area */}
        <GlassCard>
          <DropZone
            isDragActive={dragActive}
            onDragEnter={handleDrag}
            onDragLeave={handleDrag}
            onDragOver={handleDrag}
            onDrop={handleDrop}
            onClick={() => document.getElementById('file-input')?.click()}
          >
            <input
              id="file-input"
              type="file"
              multiple
              accept=".xlsx,.xls,.csv"
              onChange={handleFileInput}
              style={{ display: 'none' }}
            />
            <CloudUploadIcon sx={{ fontSize: 64, color: 'primary.main', mb: 2 }} />
            <Typography variant="h6" sx={{ color: 'text.primary', mb: 1 }}>
              {dragActive ? 'Drop files here' : 'Drag and drop files here'}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary', mb: 2 }}>
              or click to browse files
            </Typography>
            <Typography variant="caption" sx={{ color: 'text.disabled' }}>
              Supported formats: Excel (.xlsx, .xls), CSV (.csv)
            </Typography>
            
            {uploadProgress > 0 && (
              <Box sx={{ mt: 3, width: '100%', maxWidth: 400, mx: 'auto' }}>
                <LinearProgress 
                  variant="determinate" 
                  value={uploadProgress} 
                  sx={{
                    height: 8,
                    borderRadius: 4,
                    '& .MuiLinearProgress-bar': {
                      background: 'linear-gradient(45deg, #EC2227, #FF5757)'
                    }
                  }}
                />
                <Typography variant="caption" sx={{ color: 'text.secondary', mt: 1, display: 'block' }}>
                  Uploading... {Math.round(uploadProgress)}%
                </Typography>
              </Box>
            )}
          </DropZone>
        </GlassCard>

        {/* Upload History */}
        <GlassCard>
          <Typography variant="h6" sx={{ fontWeight: 600, color: 'text.primary', mb: 2 }}>
            Upload History
          </Typography>
          <StyledDataGrid
            rows={uploadHistory}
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

      {/* Preview Dialog */}
      <Dialog
        open={openPreview}
        onClose={() => setOpenPreview(false)}
        maxWidth="lg"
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
          Preview Data - {selectedFile?.fileName}
        </DialogTitle>
        <DialogContent>
          <Stack spacing={2}>
            {selectedFile?.errors && selectedFile.errors.length > 0 && (
              <Alert severity="error">
                <Typography variant="subtitle2">Validation Errors:</Typography>
                <List dense>
                  {selectedFile.errors.map((error, index) => (
                    <ListItem key={index}>
                      <ListItemText primary={error} />
                    </ListItem>
                  ))}
                </List>
              </Alert>
            )}
            
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              Showing first 10 rows of {selectedFile?.rowCount} total rows
            </Typography>
            
            <StyledDataGrid
              rows={previewData}
              columns={previewColumns}
              hideFooter
              autoHeight
              disableRowSelectionOnClick
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenPreview(false)} sx={{ color: 'text.secondary' }}>
            Close
          </Button>
          {selectedFile && selectedFile.errors?.length === 0 && (
            <Button
              onClick={() => {
                handleImport(selectedFile.id);
                setOpenPreview(false);
              }}
              variant="contained"
              sx={{
                background: 'linear-gradient(45deg, #EC2227, #FF5757)',
                '&:hover': {
                  background: 'linear-gradient(45deg, #B71C1C, #EC2227)'
                }
              }}
            >
              Import Data
            </Button>
          )}
        </DialogActions>
      </Dialog>
    </PageContainer>
  );
};

export default FileUploadPage;