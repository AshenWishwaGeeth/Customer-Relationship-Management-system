import React, { useState, useEffect } from 'react';
import {
  Box,
  Button,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Grid,
  Dialog,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Chip,
  IconButton,
  Typography,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import VisibilityIcon from '@mui/icons-material/Visibility';
import Layout from '../components/Layout/Layout';
import LeadForm from '../components/Leads/LeadForm';
import { leadService } from '../services/lead.service';
import type { Lead } from '../types';
import { useNavigate } from 'react-router-dom';

const Leads: React.FC = () => {
  const navigate = useNavigate();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [openForm, setOpenForm] = useState(false);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [filters, setFilters] = useState({
    status: '',
    lead_source: '',
    assigned_salesperson: '',
    search: '',
  });

  useEffect(() => {
    fetchLeads();
  }, []);

  const fetchLeads = async () => {
    try {
      const data = await leadService.getLeads();
      setLeads(data);
    } catch (error) {
      console.error('Error fetching leads:', error);
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this lead?')) {
      await leadService.deleteLead(id);
      fetchLeads();
    }
  };

  const getStatusColor = (status: string): 'default' | 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning' => {
    const colors: Record<string, any> = {
      New: 'default',
      Contacted: 'info',
      Qualified: 'warning',
      'Proposal Sent': 'primary',
      Won: 'success',
      Lost: 'error',
    };
    return colors[status] || 'default';
  };

  const filteredLeads = leads.filter(lead => {
    if (filters.status && lead.status !== filters.status) return false;
    if (filters.lead_source && lead.lead_source !== filters.lead_source) return false;
    if (filters.assigned_salesperson && lead.assigned_salesperson !== filters.assigned_salesperson) return false;
    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      return lead.lead_name.toLowerCase().includes(searchLower) ||
             lead.company_name.toLowerCase().includes(searchLower) ||
             lead.email.toLowerCase().includes(searchLower);
    }
    return true;
  });

  return (
    <Layout>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 600 }}>
          Lead Management
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => {
            setSelectedLead(null);
            setOpenForm(true);
          }}
        >
          Add New Lead
        </Button>
      </Box>

      {/* Filters */}
      <Paper sx={{ p: 2, mb: 3 }}>
        <Grid container spacing={2}>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <TextField
              fullWidth
              label="Search"
              placeholder="Name, company, or email"
              value={filters.search}
              onChange={(e) => setFilters({ ...filters, search: e.target.value })}
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <FormControl fullWidth>
              <InputLabel>Status</InputLabel>
              <Select
                value={filters.status}
                label="Status"
                onChange={(e) => setFilters({ ...filters, status: e.target.value })}
              >
                <MenuItem value="">All</MenuItem>
                <MenuItem value="New">New</MenuItem>
                <MenuItem value="Contacted">Contacted</MenuItem>
                <MenuItem value="Qualified">Qualified</MenuItem>
                <MenuItem value="Proposal Sent">Proposal Sent</MenuItem>
                <MenuItem value="Won">Won</MenuItem>
                <MenuItem value="Lost">Lost</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <FormControl fullWidth>
              <InputLabel>Lead Source</InputLabel>
              <Select
                value={filters.lead_source}
                label="Lead Source"
                onChange={(e) => setFilters({ ...filters, lead_source: e.target.value })}
              >
                <MenuItem value="">All</MenuItem>
                <MenuItem value="Website">Website</MenuItem>
                <MenuItem value="LinkedIn">LinkedIn</MenuItem>
                <MenuItem value="Referral">Referral</MenuItem>
                <MenuItem value="Cold Email">Cold Email</MenuItem>
                <MenuItem value="Event">Event</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid size={{ xs: 12, sm: 6, md: 3 }}>
            <FormControl fullWidth>
              <InputLabel>Salesperson</InputLabel>
              <Select
                value={filters.assigned_salesperson}
                label="Salesperson"
                onChange={(e) => setFilters({ ...filters, assigned_salesperson: e.target.value })}
              >
               <MenuItem value="">All</MenuItem>
               <MenuItem value="Nimal Perera">Nimal Perera</MenuItem>
               <MenuItem value="Kamal Silva">Kamal Silva</MenuItem>
               <MenuItem value="Saman Kumara">Saman Kumara</MenuItem>
              <MenuItem value="Chathuri Fernando">Chathuri Fernando</MenuItem>
              </Select>
            </FormControl>
          </Grid>
        </Grid>
      </Paper>

      {/* Leads Table */}
      <TableContainer component={Paper}>
        <Table>
          <TableHead sx={{ bgcolor: '#f5f5f5' }}>
            <TableRow>
              <TableCell><strong>Lead Name</strong></TableCell>
              <TableCell><strong>Company</strong></TableCell>
              <TableCell><strong>Email</strong></TableCell>
              <TableCell><strong>Phone</strong></TableCell>
              <TableCell><strong>Source</strong></TableCell>
              <TableCell><strong>Salesperson</strong></TableCell>
              <TableCell><strong>Status</strong></TableCell>
              <TableCell><strong>Deal Value</strong></TableCell>
              <TableCell><strong>Actions</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredLeads.map((lead) => (
              <TableRow key={lead.id} hover>
                <TableCell>{lead.lead_name}</TableCell>
                <TableCell>{lead.company_name}</TableCell>
                <TableCell>{lead.email}</TableCell>
                <TableCell>{lead.phone}</TableCell>
                <TableCell>{lead.lead_source}</TableCell>
                <TableCell>{lead.assigned_salesperson}</TableCell>
                <TableCell>
                  <Chip
                    label={lead.status}
                    color={getStatusColor(lead.status)}
                    size="small"
                  />
                </TableCell>
                <TableCell>${lead.estimated_deal_value?.toLocaleString()}</TableCell>
                <TableCell>
                  <IconButton
                    size="small"
                    color="primary"
                    onClick={() => navigate(`/leads/${lead.id}`)}
                  >
                    <VisibilityIcon />
                  </IconButton>
                  <IconButton
                    size="small"
                    color="info"
                    onClick={() => {
                      setSelectedLead(lead);
                      setOpenForm(true);
                    }}
                  >
                    <EditIcon />
                  </IconButton>
                  <IconButton
                    size="small"
                    color="error"
                    onClick={() => lead.id && handleDelete(lead.id)}
                  >
                    <DeleteIcon />
                  </IconButton>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Lead Form Dialog */}
      <Dialog
        open={openForm}
        onClose={() => setOpenForm(false)}
        maxWidth="md"
        fullWidth
      >
        <LeadForm
          lead={selectedLead}
          onClose={() => setOpenForm(false)}
          onSave={() => {
            setOpenForm(false);
            fetchLeads();
          }}
        />
      </Dialog>
    </Layout>
  );
};

export default Leads;