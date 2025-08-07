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
  Paper,
  Switch,
  FormControlLabel,
  Tabs,
  Tab,
  Divider,
  Alert,
  Snackbar
} from '@mui/material';
import { styled } from '@mui/material/styles';
import SaveIcon from '@mui/icons-material/Save';
import RestoreIcon from '@mui/icons-material/Restore';
import PersonIcon from '@mui/icons-material/Person';
import NotificationsIcon from '@mui/icons-material/Notifications';
import SettingsIcon from '@mui/icons-material/Settings';

import { mockSettingsData, OrderType, Theme } from '../data/extendedMockData';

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

const TabPanel = ({ children, value, index, ...other }: any) => {
  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`settings-tabpanel-${index}`}
      aria-labelledby={`settings-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box sx={{ pt: 3 }}>
          {children}
        </Box>
      )}
    </div>
  );
};

const SettingsPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState(0);
  const [showSnackbar, setShowSnackbar] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  
  // User Preferences State
  const [userPreferences, setUserPreferences] = useState(mockSettingsData.userPreferences);
  
  // Notification Settings State
  const [notificationSettings, setNotificationSettings] = useState(mockSettingsData.notificationSettings);
  
  // System Defaults State
  const [systemDefaults, setSystemDefaults] = useState(mockSettingsData.systemDefaults);

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setActiveTab(newValue);
  };

  const handleSaveSettings = () => {
    // In a real app, this would make an API call to save settings
    setSnackbarMessage('Settings saved successfully!');
    setShowSnackbar(true);
  };

  const handleResetSettings = () => {
    setUserPreferences(mockSettingsData.userPreferences);
    setNotificationSettings(mockSettingsData.notificationSettings);
    setSystemDefaults(mockSettingsData.systemDefaults);
    setSnackbarMessage('Settings reset to default values!');
    setShowSnackbar(true);
  };

  const updateUserPreference = (key: string, value: any) => {
    setUserPreferences(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const updateNotificationSetting = (key: string, value: boolean) => {
    setNotificationSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const updateSystemDefault = (key: string, value: any) => {
    setSystemDefaults(prev => ({
      ...prev,
      [key]: value
    }));
  };

  return (
    <PageContainer>
      <Stack spacing={3}>
        {/* Header */}
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Typography variant="h4" sx={{ fontWeight: 700, color: 'text.primary' }}>
            Settings
          </Typography>
          <Stack direction="row" spacing={2}>
            <Button
              variant="outlined"
              startIcon={<RestoreIcon />}
              onClick={handleResetSettings}
              sx={{ color: 'text.primary', borderColor: 'rgba(255, 255, 255, 0.3)' }}
            >
              Reset to Default
            </Button>
            <Button
              variant="contained"
              startIcon={<SaveIcon />}
              onClick={handleSaveSettings}
              sx={{
                background: 'linear-gradient(45deg, #EC2227, #FF5757)',
                '&:hover': {
                  background: 'linear-gradient(45deg, #B71C1C, #EC2227)'
                }
              }}
            >
              Save Settings
            </Button>
          </Stack>
        </Stack>

        {/* Settings Tabs */}
        <GlassCard>
          <Tabs
            value={activeTab}
            onChange={handleTabChange}
            sx={{
              '& .MuiTab-root': {
                color: 'text.secondary',
                '&.Mui-selected': {
                  color: 'primary.main'
                }
              },
              '& .MuiTabs-indicator': {
                backgroundColor: 'primary.main'
              }
            }}
          >
            <Tab
              icon={<PersonIcon />}
              label="User Preferences"
              iconPosition="start"
            />
            <Tab
              icon={<NotificationsIcon />}
              label="Notifications"
              iconPosition="start"
            />
            <Tab
              icon={<SettingsIcon />}
              label="System Defaults"
              iconPosition="start"
            />
          </Tabs>

          {/* User Preferences Tab */}
          <TabPanel value={activeTab} index={0}>
            <Stack spacing={3}>
              <Typography variant="h6" sx={{ color: 'text.primary' }}>
                User Preferences
              </Typography>
              
              <Stack direction="row" spacing={3}>
                <FormControl sx={{ minWidth: 200 }}>
                  <InputLabel>Theme</InputLabel>
                  <Select
                    value={userPreferences.theme}
                    label="Theme"
                    onChange={(e) => updateUserPreference('theme', e.target.value)}
                  >
                    <MenuItem value={Theme.LIGHT}>Light Mode</MenuItem>
                    <MenuItem value={Theme.DARK}>Dark Mode</MenuItem>
                  </Select>
                </FormControl>

                <FormControl sx={{ minWidth: 200 }}>
                  <InputLabel>Language</InputLabel>
                  <Select
                    value={userPreferences.language}
                    label="Language"
                    onChange={(e) => updateUserPreference('language', e.target.value)}
                  >
                    <MenuItem value="en">English</MenuItem>
                    <MenuItem value="sw">Swahili</MenuItem>
                    <MenuItem value="fr">French</MenuItem>
                  </Select>
                </FormControl>
              </Stack>

              <Stack direction="row" spacing={3}>
                <FormControl sx={{ minWidth: 200 }}>
                  <InputLabel>Time Zone</InputLabel>
                  <Select
                    value={userPreferences.timeZone}
                    label="Time Zone"
                    onChange={(e) => updateUserPreference('timeZone', e.target.value)}
                  >
                    <MenuItem value="Africa/Nairobi">Africa/Nairobi (EAT)</MenuItem>
                    <MenuItem value="UTC">UTC</MenuItem>
                    <MenuItem value="Europe/London">Europe/London (GMT)</MenuItem>
                  </Select>
                </FormControl>

                <FormControl sx={{ minWidth: 200 }}>
                  <InputLabel>Date Format</InputLabel>
                  <Select
                    value={userPreferences.dateFormat}
                    label="Date Format"
                    onChange={(e) => updateUserPreference('dateFormat', e.target.value)}
                  >
                    <MenuItem value="DD/MM/YYYY">DD/MM/YYYY</MenuItem>
                    <MenuItem value="MM/DD/YYYY">MM/DD/YYYY</MenuItem>
                    <MenuItem value="YYYY-MM-DD">YYYY-MM-DD</MenuItem>
                  </Select>
                </FormControl>
              </Stack>

              <FormControl sx={{ minWidth: 200 }}>
                <InputLabel>Currency</InputLabel>
                <Select
                  value={userPreferences.currency}
                  label="Currency"
                  onChange={(e) => updateUserPreference('currency', e.target.value)}
                >
                  <MenuItem value="KES">Kenyan Shilling (KES)</MenuItem>
                  <MenuItem value="USD">US Dollar (USD)</MenuItem>
                  <MenuItem value="EUR">Euro (EUR)</MenuItem>
                </Select>
              </FormControl>
            </Stack>
          </TabPanel>

          {/* Notifications Tab */}
          <TabPanel value={activeTab} index={1}>
            <Stack spacing={3}>
              <Typography variant="h6" sx={{ color: 'text.primary' }}>
                Notification Settings
              </Typography>
              
              <Alert severity="info" sx={{ backgroundColor: 'rgba(30, 64, 175, 0.1)' }}>
                Configure how you want to receive notifications about system events.
              </Alert>

              <Stack spacing={2}>
                <FormControlLabel
                  control={
                    <Switch
                      checked={notificationSettings.emailNotifications}
                      onChange={(e) => updateNotificationSetting('emailNotifications', e.target.checked)}
                      color="primary"
                    />
                  }
                  label="Email Notifications"
                  sx={{ color: 'text.primary' }}
                />

                <Divider sx={{ borderColor: 'rgba(255, 255, 255, 0.1)' }} />

                <FormControlLabel
                  control={
                    <Switch
                      checked={notificationSettings.lowStockAlerts}
                      onChange={(e) => updateNotificationSetting('lowStockAlerts', e.target.checked)}
                      color="primary"
                    />
                  }
                  label="Low Stock Alerts"
                  sx={{ color: 'text.primary' }}
                />

                <FormControlLabel
                  control={
                    <Switch
                      checked={notificationSettings.orderUpdates}
                      onChange={(e) => updateNotificationSetting('orderUpdates', e.target.checked)}
                      color="primary"
                    />
                  }
                  label="Order Status Updates"
                  sx={{ color: 'text.primary' }}
                />

                <FormControlLabel
                  control={
                    <Switch
                      checked={notificationSettings.mroNotifications}
                      onChange={(e) => updateNotificationSetting('mroNotifications', e.target.checked)}
                      color="primary"
                    />
                  }
                  label="MRO Task Notifications"
                  sx={{ color: 'text.primary' }}
                />

                <FormControlLabel
                  control={
                    <Switch
                      checked={notificationSettings.systemAlerts}
                      onChange={(e) => updateNotificationSetting('systemAlerts', e.target.checked)}
                      color="primary"
                    />
                  }
                  label="System Alerts"
                  sx={{ color: 'text.primary' }}
                />
              </Stack>
            </Stack>
          </TabPanel>

          {/* System Defaults Tab */}
          <TabPanel value={activeTab} index={2}>
            <Stack spacing={3}>
              <Typography variant="h6" sx={{ color: 'text.primary' }}>
                System Defaults
              </Typography>
              
              <Alert severity="warning" sx={{ backgroundColor: 'rgba(245, 158, 11, 0.1)' }}>
                These settings affect the default behavior of the system for all users.
              </Alert>

              <Stack spacing={3}>
                <TextField
                  label="Default Minimum Stock Level"
                  type="number"
                  value={systemDefaults.defaultMinimumStock}
                  onChange={(e) => updateSystemDefault('defaultMinimumStock', Number(e.target.value))}
                  inputProps={{ min: 1 }}
                  sx={{ maxWidth: 300 }}
                  helperText="Default minimum stock level for new parts"
                />

                <TextField
                  label="Auto-reorder Threshold"
                  type="number"
                  value={systemDefaults.autoReorderThreshold}
                  onChange={(e) => updateSystemDefault('autoReorderThreshold', Number(e.target.value))}
                  inputProps={{ min: 1 }}
                  sx={{ maxWidth: 300 }}
                  helperText="Trigger auto-reorder when stock falls below this level"
                />

                <FormControl sx={{ maxWidth: 300 }}>
                  <InputLabel>Default Order Type</InputLabel>
                  <Select
                    value={systemDefaults.defaultOrderType}
                    label="Default Order Type"
                    onChange={(e) => updateSystemDefault('defaultOrderType', e.target.value)}
                  >
                    <MenuItem value={OrderType.ISSUE}>Issue</MenuItem>
                    <MenuItem value={OrderType.RESTOCK}>Restock</MenuItem>
                  </Select>
                </FormControl>

                <TextField
                  label="Session Timeout (minutes)"
                  type="number"
                  value={systemDefaults.sessionTimeout}
                  onChange={(e) => updateSystemDefault('sessionTimeout', Number(e.target.value))}
                  inputProps={{ min: 5, max: 480 }}
                  sx={{ maxWidth: 300 }}
                  helperText="Automatic logout after inactivity"
                />
              </Stack>
            </Stack>
          </TabPanel>
        </GlassCard>
      </Stack>

      {/* Success Snackbar */}
      <Snackbar
        open={showSnackbar}
        autoHideDuration={3000}
        onClose={() => setShowSnackbar(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      >
        <Alert
          onClose={() => setShowSnackbar(false)}
          severity="success"
          sx={{
            background: 'rgba(5, 150, 105, 0.1)',
            backdropFilter: 'blur(20px)',
            border: '1px solid rgba(5, 150, 105, 0.3)'
          }}
        >
          {snackbarMessage}
        </Alert>
      </Snackbar>
    </PageContainer>
  );
};

export default SettingsPage;