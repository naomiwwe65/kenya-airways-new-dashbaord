import React, { useState, FormEvent } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Stack,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Typography,
  Alert
} from '@mui/material';
import { DatePicker, LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { styled } from '@mui/material/styles';
import CalendarTodayIcon from '@mui/icons-material/CalendarToday';
import { JobStatus, FinanceSharing } from '../data/mroJobTrackerMockData';

const GlassDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialog-paper': {
    background: 'rgba(255, 255, 255, 0.05)',
    backdropFilter: 'blur(20px)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
    borderRadius: '16px',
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

const StyledDatePicker = styled(DatePicker)(({ theme }) => ({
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

interface JobTrackerData {
  customer: string;
  description: string;
  part_number: string;
  serial_number: string;
  lpo_date: Date | null;
  lpo_number: string;
  ro_number: string;
  kq_repair_order_date: Date | null;
  job_card_no: string;
  job_card_date: Date | null;
  kq_works_order_wo_no: string;
  kq_works_order_date: Date | null;
  job_status: JobStatus;
  job_status_date: Date | null;
  job_card_shared_with_finance: FinanceSharing;
}

interface MROJobTrackerFormProps {
  open: boolean;
  onClose: () => void;
  initialData?: Partial<JobTrackerData>;
  onSave: (data: JobTrackerData) => Promise<void>;
}

const JOB_STATUSES = [
  JobStatus.PENDING,
  JobStatus.IN_PROGRESS,
  JobStatus.COMPLETED,
  JobStatus.ON_HOLD,
  JobStatus.CANCELLED
];

const MROJobTrackerForm: React.FC<MROJobTrackerFormProps> = ({
  open,
  onClose,
  initialData,
  onSave
}) => {
  const [formData, setFormData] = useState<JobTrackerData>({
    customer: initialData?.customer || '',
    description: initialData?.description || '',
    part_number: initialData?.part_number || '',
    serial_number: initialData?.serial_number || '',
    lpo_date: initialData?.lpo_date || null,
    lpo_number: initialData?.lpo_number || '',
    ro_number: initialData?.ro_number || '',
    kq_repair_order_date: initialData?.kq_repair_order_date || null,
    job_card_no: initialData?.job_card_no || '',
    job_card_date: initialData?.job_card_date || null,
    kq_works_order_wo_no: initialData?.kq_works_order_wo_no || '',
    kq_works_order_date: initialData?.kq_works_order_date || null,
    job_status: initialData?.job_status || JobStatus.PENDING,
    job_status_date: initialData?.job_status_date || new Date(),
    job_card_shared_with_finance: initialData?.job_card_shared_with_finance || FinanceSharing.NO
  });

  const [isSaving, setIsSaving] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleChange = (field: keyof JobTrackerData, value: string | Date | null) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.customer?.trim()) {
      newErrors.customer = 'Customer is required';
    }
    if (!formData.description?.trim()) {
      newErrors.description = 'Description is required';
    }
    if (!formData.job_card_no?.trim()) {
      newErrors.job_card_no = 'Job card number is required';
    }
    if (formData.lpo_date && formData.lpo_date > new Date()) {
      newErrors.lpo_date = 'LPO date cannot be in the future';
    }
    if (formData.job_card_date && formData.job_card_date > new Date()) {
      newErrors.job_card_date = 'Job card date cannot be in the future';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSaving(true);
    try {
      await onSave(formData);
      onClose();
    } catch (error) {
      console.error('Error saving job:', error);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <GlassDialog open={open} onClose={onClose} maxWidth="md" fullWidth>
        <DialogTitle>
          <Typography variant="h6" sx={{ fontWeight: 600, color: 'text.primary' }}>
            {initialData ? 'Edit Job Tracker' : 'Create New Job Tracker'}
          </Typography>
        </DialogTitle>
        
        <form onSubmit={handleSubmit}>
          <DialogContent>
            <Stack spacing={3} sx={{ mt: 1 }}>
              {/* Customer and Description */}
              <Stack direction="row" spacing={2}>
                <StyledTextField
                  label="Customer"
                  value={formData.customer}
                  onChange={(e) => handleChange('customer', e.target.value)}
                  error={!!errors.customer}
                  helperText={errors.customer}
                  required
                  fullWidth
                />
                <StyledTextField
                  label="Description"
                  value={formData.description}
                  onChange={(e) => handleChange('description', e.target.value)}
                  error={!!errors.description}
                  helperText={errors.description}
                  required
                  fullWidth
                />
              </Stack>

              {/* Part Number and Serial Number */}
              <Stack direction="row" spacing={2}>
                <StyledTextField
                  label="Part Number"
                  value={formData.part_number}
                  onChange={(e) => handleChange('part_number', e.target.value)}
                  fullWidth
                />
                <StyledTextField
                  label="Serial Number"
                  value={formData.serial_number}
                  onChange={(e) => handleChange('serial_number', e.target.value)}
                  fullWidth
                />
              </Stack>

              {/* LPO Date and LPO Number */}
              <Stack direction="row" spacing={2}>
                <StyledDatePicker
                  label="LPO Date"
                  value={formData.lpo_date}
                  onChange={(date) => handleChange('lpo_date', date)}
                  slots={{
                    openPickerIcon: CalendarTodayIcon
                  }}
                  slotProps={{
                    textField: {
                      error: !!errors.lpo_date,
                      helperText: errors.lpo_date,
                      fullWidth: true
                    }
                  }}
                />
                <StyledTextField
                  label="LPO Number"
                  value={formData.lpo_number}
                  onChange={(e) => handleChange('lpo_number', e.target.value)}
                  fullWidth
                />
              </Stack>

              {/* RO Number and KQ Repair Order Date */}
              <Stack direction="row" spacing={2}>
                <StyledTextField
                  label="RO Number"
                  value={formData.ro_number}
                  onChange={(e) => handleChange('ro_number', e.target.value)}
                  fullWidth
                />
                <StyledDatePicker
                  label="KQ Repair Order Date"
                  value={formData.kq_repair_order_date}
                  onChange={(date) => handleChange('kq_repair_order_date', date)}
                  slots={{
                    openPickerIcon: CalendarTodayIcon
                  }}
                  slotProps={{
                    textField: {
                      fullWidth: true
                    }
                  }}
                />
              </Stack>

              {/* Job Card Number and Job Card Date */}
              <Stack direction="row" spacing={2}>
                <StyledTextField
                  label="Job Card Number"
                  value={formData.job_card_no}
                  onChange={(e) => handleChange('job_card_no', e.target.value)}
                  error={!!errors.job_card_no}
                  helperText={errors.job_card_no}
                  required
                  fullWidth
                />
                <StyledDatePicker
                  label="Job Card Date"
                  value={formData.job_card_date}
                  onChange={(date) => handleChange('job_card_date', date)}
                  slots={{
                    openPickerIcon: CalendarTodayIcon
                  }}
                  slotProps={{
                    textField: {
                      error: !!errors.job_card_date,
                      helperText: errors.job_card_date,
                      fullWidth: true
                    }
                  }}
                />
              </Stack>

              {/* KQ Works Order WO No and Date */}
              <Stack direction="row" spacing={2}>
                <StyledTextField
                  label="KQ Works Order WO No"
                  value={formData.kq_works_order_wo_no}
                  onChange={(e) => handleChange('kq_works_order_wo_no', e.target.value)}
                  fullWidth
                />
                <StyledDatePicker
                  label="KQ Works Order Date"
                  value={formData.kq_works_order_date}
                  onChange={(date) => handleChange('kq_works_order_date', date)}
                  slots={{
                    openPickerIcon: CalendarTodayIcon
                  }}
                  slotProps={{
                    textField: {
                      fullWidth: true
                    }
                  }}
                />
              </Stack>

              {/* Job Status and Job Status Date */}
              <Stack direction="row" spacing={2}>
                <FormControl fullWidth>
                  <InputLabel sx={{ color: 'text.secondary' }}>Job Status</InputLabel>
                  <Select
                    value={formData.job_status}
                    label="Job Status"
                    onChange={(e) => handleChange('job_status', e.target.value as JobStatus)}
                    sx={{
                      background: 'rgba(255, 255, 255, 0.05)',
                      '& .MuiOutlinedInput-notchedOutline': {
                        borderColor: 'rgba(255, 255, 255, 0.2)'
                      },
                      '&:hover .MuiOutlinedInput-notchedOutline': {
                        borderColor: 'rgba(255, 255, 255, 0.3)'
                      },
                      '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                        borderColor: 'primary.main'
                      },
                      color: 'text.primary'
                    }}
                  >
                    {JOB_STATUSES.map((status) => (
                      <MenuItem key={status} value={status}>
                        {status}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
                <StyledDatePicker
                  label="Job Status Date"
                  value={formData.job_status_date}
                  onChange={(date) => handleChange('job_status_date', date)}
                  slots={{
                    openPickerIcon: CalendarTodayIcon
                  }}
                  slotProps={{
                    textField: {
                      fullWidth: true
                    }
                  }}
                />
              </Stack>

              {/* Shared with Finance */}
              <FormControl fullWidth>
                <InputLabel sx={{ color: 'text.secondary' }}>Shared with Finance</InputLabel>
                <Select
                  value={formData.job_card_shared_with_finance}
                  label="Shared with Finance"
                  onChange={(e) => handleChange('job_card_shared_with_finance', e.target.value as FinanceSharing)}
                  sx={{
                    background: 'rgba(255, 255, 255, 0.05)',
                    '& .MuiOutlinedInput-notchedOutline': {
                      borderColor: 'rgba(255, 255, 255, 0.2)'
                    },
                    '&:hover .MuiOutlinedInput-notchedOutline': {
                      borderColor: 'rgba(255, 255, 255, 0.3)'
                    },
                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                      borderColor: 'primary.main'
                    },
                    color: 'text.primary'
                  }}
                >
                  <MenuItem value={FinanceSharing.YES}>Yes</MenuItem>
                  <MenuItem value={FinanceSharing.NO}>No</MenuItem>
                </Select>
              </FormControl>
            </Stack>
          </DialogContent>
          
          <DialogActions sx={{ p: 3 }}>
            <Button 
              onClick={onClose} 
              sx={{ color: 'text.secondary' }}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="contained"
              disabled={isSaving}
              sx={{
                background: 'linear-gradient(45deg, #EC2227, #FF5757)',
                '&:hover': {
                  background: 'linear-gradient(45deg, #B71C1C, #EC2227)'
                }
              }}
            >
              {isSaving ? 'Saving...' : 'Save Changes'}
            </Button>
          </DialogActions>
        </form>
      </GlassDialog>
    </LocalizationProvider>
  );
};

export default MROJobTrackerForm;