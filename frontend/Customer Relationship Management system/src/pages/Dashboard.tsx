import React, { useState, useEffect } from 'react';
import {
  Grid,
  Card,
  CardContent,
  Typography,
  Box,
  CircularProgress,
  Alert,
  Button,
} from '@mui/material';
import PeopleIcon from '@mui/icons-material/People';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import MonetizationOnIcon from '@mui/icons-material/MonetizationOn';
import RefreshIcon from '@mui/icons-material/Refresh';
import { leadService } from '../services/lead.service';
import type { DashboardData } from '../types';
import Layout from '../components/Layout/Layout';

const Dashboard: React.FC = () => {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('token');
    const user = localStorage.getItem('user');
    
    console.log('🔍 Dashboard - Checking auth...');
    console.log('Token exists:', !!token);
    console.log('User exists:', !!user);
    
    if (!token || !user) {
      console.log('❌ Dashboard - No token/user. Redirecting to login...');
      setError('No valid session found. Redirecting to login...');
      setTimeout(() => {
        window.location.href = '/login';
      }, 1500);
      return;
    }
    
    console.log('✅ Dashboard - Auth OK. Fetching data...');
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      setError(null);
      console.log('Fetching dashboard data...');
      console.log('Token exists:', !!localStorage.getItem('token'));
      
      const dashboardData = await leadService.getDashboardData();
      console.log('Dashboard data received:', dashboardData);
      setData(dashboardData);
    } catch (err: any) {
      console.error('Error fetching dashboard data:', err);
      
      // More detailed error message
      let errorMsg = 'Failed to load dashboard data';
      
      if (err.code === 'ERR_NETWORK') {
        errorMsg = 'Cannot connect to backend server. Please make sure backend is running on port 5000';
      } else if (err.response?.status === 401 || err.response?.status === 403) {
        errorMsg = 'Session expired or unauthorized. Redirecting to login...';
        setError(errorMsg);
        // Redirect to login after 2 seconds
        setTimeout(() => {
          localStorage.removeItem('token');
          window.location.href = '/login';
        }, 2000);
        return;
      } else if (err.response?.status === 404) {
        errorMsg = 'Dashboard API endpoint not found. Please check backend routes.';
      } else if (err.response?.data?.msg) {
        errorMsg = err.response.data.msg;
      } else if (err.message) {
        errorMsg = err.message;
      }
      
      setError(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <Layout>
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh', flexDirection: 'column' }}>
          <CircularProgress />
          <Typography sx={{ mt: 2 }}>Loading dashboard data...</Typography>
        </Box>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout>
        <Box sx={{ p: 3 }}>
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
          <Typography variant="body1" gutterBottom sx={{ fontWeight: 500, mb: 1 }}>
            Please check:
          </Typography>
          <ul style={{ marginTop: '10px', marginBottom: '20px' }}>
            <li>Backend server is running on port 5000</li>
            <li>You are logged in with valid token</li>
            <li>Database has leads data</li>
          </ul>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button 
              variant="contained" 
              startIcon={<RefreshIcon />}
              onClick={fetchDashboardData}
            >
              Retry
            </Button>
            <Button 
              variant="outlined" 
              onClick={() => {
                localStorage.removeItem('token');
                window.location.href = '/login';
              }}
            >
              Go to Login
            </Button>
          </Box>
        </Box>
      </Layout>
    );
  }

  const stats = [
    {
      title: 'Total Leads',
      value: data?.total_leads || 0,
      icon: <PeopleIcon sx={{ fontSize: 40, color: '#1976d2' }} />,
      color: '#e3f2fd',
    },
    {
      title: 'New Leads',
      value: data?.new_leads || 0,
      icon: <TrendingUpIcon sx={{ fontSize: 40, color: '#4caf50' }} />,
      color: '#e8f5e9',
    },
    {
      title: 'Qualified Leads',
      value: data?.qualified_leads || 0,
      icon: <EmojiEventsIcon sx={{ fontSize: 40, color: '#ff9800' }} />,
      color: '#fff3e0',
    },
    {
      title: 'Won Leads',
      value: data?.won_leads || 0,
      icon: <EmojiEventsIcon sx={{ fontSize: 40, color: '#4caf50' }} />,
      color: '#e8f5e9',
    },
    {
      title: 'Lost Leads',
      value: data?.lost_leads || 0,
      icon: <TrendingUpIcon sx={{ fontSize: 40, color: '#f44336' }} />,
      color: '#ffebee',
    },
    {
      title: 'Total Deal Value',
      value: `$${data?.total_estimated_value?.toLocaleString() || 0}`,
      icon: <MonetizationOnIcon sx={{ fontSize: 40, color: '#1976d2' }} />,
      color: '#e3f2fd',
    },
    {
      title: 'Won Deals Value',
      value: `$${data?.total_won_value?.toLocaleString() || 0}`,
      icon: <MonetizationOnIcon sx={{ fontSize: 40, color: '#4caf50' }} />,
      color: '#e8f5e9',
    },
  ];

  return (
    <Layout>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 600 }}>
          Dashboard
        </Typography>
        <Button 
          variant="outlined" 
          startIcon={<RefreshIcon />}
          onClick={fetchDashboardData}
        >
          Refresh
        </Button>
      </Box>
      
      <Grid container spacing={3}>
        {stats.map((stat, index) => (
          <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={index}>
            <Card sx={{ height: '100%', backgroundColor: stat.color, transition: 'transform 0.2s', '&:hover': { transform: 'scale(1.02)' } }}>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Box>
                    <Typography variant="h6" component="div" gutterBottom>
                      {stat.title}
                    </Typography>
                    <Typography variant="h4" component="div" sx={{ fontWeight: 600 }}>
                      {stat.value}
                    </Typography>
                  </Box>
                  {stat.icon}
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Layout>
  );
};

export default Dashboard;