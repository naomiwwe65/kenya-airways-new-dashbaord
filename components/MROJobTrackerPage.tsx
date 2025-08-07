import React, { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Stack,
  Paper,
  Tabs,
  Tab
} from '@mui/material';
import { styled } from '@mui/material/styles';
import AddIcon from '@mui/icons-material/Add';
import SaveAltIcon from '@mui/icons-material/SaveAlt';
import MROJobTrackerForm from './MROJobTrackerForm';
import MROTaskTable from './MROTaskTable';
import { mockQuery, JobStatus, FinanceSharing } from '../data/mroJobTrackerMockData';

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
  padding: theme.spacing(3)
}));

const StyledTabs = styled(Tabs)(({ theme }) => ({
  '& .MuiTabs-indicator': {
    backgroundColor: theme.palette.primary.main
  },
  '& .MuiTab-root': {
    color: theme.palette.text.secondary,
    '&.Mui-selected': {
      color: theme.palette.primary.main
    }
  }
}));

interface TabPanelProps {
  children?: React.ReactNode;
  index: number;
  value: number;
}

const TabPanel: React.FC<TabPanelProps> = ({ children, value, index, ...other }) => {
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`mro-tabpanel-${index}`}
      aria-labelledby={`mro-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ pt: 3 }}>{children}</Box>}
    </div>
  );
};

const MROJobTrackerPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [openJobForm, setOpenJobForm] = useState(false);
  const [jobTrackerData, setJobTrackerData] = useState(mockQuery.jobTrackerData);
  const [mroTasksData] = useState(mockQuery.mroTasksData);

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };

  const handleCreateJob = () => {
    setOpenJobForm(true);
  };

  const handleSaveJob = async (jobData: any) => {
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const newJob = {
        ...jobData,
        id: `job-${Date.now()}`,
        lpo_date: jobData.lpo_date?.toISOString() || '',
        kq_repair_order_date: jobData.kq_repair_order_date?.toISOString() || '',
        job_card_date: jobData.job_card_date?.toISOString() || '',
        kq_works_order_date: jobData.kq_works_order_date?.toISOString() || '',
        job_status_date: jobData.job_status_date?.toISOString() || ''
      };
      
      setJobTrackerData(prev => [...prev, newJob]);
      console.log('Job saved successfully:', newJob);
    } catch (error) {
      console.error('Error saving job:', error);
      throw error;
    }
  };

  const handleExport = () => {
    console.log('Exporting data...');
    // Implement export functionality
  };

  return (
    <PageContainer>
      <Stack spacing={3}>
        {/* Header */}
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography variant="h4" sx={{ fontWeight: 700, color: 'text.primary' }}>
            MRO Job Tracker
          </Typography>
          <Stack direction="row" spacing={2}>
            <Button
              variant="outlined"
              startIcon={<SaveAltIcon />}
              onClick={handleExport}
              sx={{ 
                color: 'text.primary', 
                borderColor: 'rgba(255, 255, 255, 0.3)',
                '&:hover': {
                  borderColor: 'rgba(255, 255, 255, 0.5)',
                  background: 'rgba(255, 255, 255, 0.05)'
                }
              }}
            >
              Export
            </Button>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={handleCreateJob}
              sx={{
                background: 'linear-gradient(45deg, #EC2227, #FF5757)',
                '&:hover': {
                  background: 'linear-gradient(45deg, #B71C1C, #EC2227)'
                }
              }}
            >
              Create Job
            </Button>
          </Stack>
        </Stack>

        {/* Tabs */}
        <GlassCard>
          <StyledTabs value={activeTab} onChange={handleTabChange}>
            <Tab label="Job Tracker" />
            <Tab label="MRO Tasks" />
          </StyledTabs>

          <TabPanel value={activeTab} index={0}>
            <Stack spacing={2}>
              <Typography variant="h6" sx={{ color: 'text.primary' }}>
                Customer Repair Orders
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                Track and manage customer repair order jobs with comprehensive details.
              </Typography>
              
              {/* Job Tracker List */}
              <Stack spacing={2}>
                {jobTrackerData.map((job) => (
                  <Paper
                    key={job.id}
                    sx={{
                      p: 2,
                      background: 'rgba(255, 255, 255, 0.02)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      borderRadius: '12px'
                    }}
                  >
                    <Stack direction="row" justifyContent="space-between" alignItems="flex-start">
                      <Stack spacing={1}>
                        <Typography variant="subtitle1" sx={{ fontWeight: 600, color: 'text.primary' }}>
                          {job.customer} - {job.description}
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                          Job Card: {job.job_card_no} | Part: {job.part_number}
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                          Serial: {job.serial_number}
                        </Typography>
                      </Stack>
                      <Stack alignItems="flex-end" spacing={1}>
                        <Button
                          variant="text"
                          size="small"
                          sx={{ 
                            color: job.job_status === JobStatus.COMPLETED ? 'success.main' : 
                                   job.job_status === JobStatus.IN_PROGRESS ? 'info.main' :
                                   job.job_status === JobStatus.ON_HOLD ? 'warning.main' :
                                   job.job_status === JobStatus.CANCELLED ? 'error.main' : 'text.secondary'
                          }}
                        >
                          {job.job_status}
                        </Button>
                        <Typography variant="caption" sx={{ color: 'text.disabled' }}>
                          Finance: {job.job_card_shared_with_finance}
                        </Typography>
                      </Stack>
                    </Stack>
                  </Paper>
                ))}
              </Stack>
            </Stack>
          </TabPanel>

          <TabPanel value={activeTab} index={1}>
            <Stack spacing={2}>
              <Typography variant="h6" sx={{ color: 'text.primary' }}>
                MRO Task Management
              </Typography>
              <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                View and manage MRO tasks with advanced search and filtering capabilities.
              </Typography>
              
              <MROTaskTable data={mroTasksData} />
            </Stack>
          </TabPanel>
        </GlassCard>
      </Stack>

      {/* Job Tracker Form Dialog */}
      <MROJobTrackerForm
        open={openJobForm}
        onClose={() => setOpenJobForm(false)}
        onSave={handleSaveJob}
      />
    </PageContainer>
  );
};

export default MROJobTrackerPage;