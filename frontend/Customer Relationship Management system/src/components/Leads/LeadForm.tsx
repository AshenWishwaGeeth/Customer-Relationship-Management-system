import React, { useState, useEffect } from 'react';
import {
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Grid,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  Alert,
} from '@mui/material';
import { leadService } from '../../services/lead.service';
import type { Lead } from '../../types';

interface LeadFormProps {
  lead: Lead | null;
  onClose: () => void;
  onSave: () => void;
}

const LeadForm: React.FC<LeadFormProps> = ({ lead, onClose, onSave }) => {
  const [formData, setFormData] = useState<Partial<Lead>>({
    lead_name: '',
    company_name: '',
    email: '',
    phone: '',
    lead_source: '',
    assigned_salesperson: '',
    status: 'New',
    estimated_deal_value: 0,
  });
  const [error, setError] = useState('');

  useEffect(() => {
    if (lead) {
      setFormData(lead);
    }
  }, [lead]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async () => {
    try {
      if (lead?.id) {
        await leadService.updateLead(lead.id, formData as Lead);
      } else {
        await leadService.createLead(formData as Lead);
      }
      onSave();
    } catch (err: any) {
      setError(err.response?.data?.msg || 'Error saving lead');
    }
  };

  const leadSources = ['Website', 'LinkedIn', 'Referral', 'Cold Email', 'Event', 'Other'];
 const salespersons = ['Nimal Perera', 'Kamal Silva', 'Saman Kumara', 'Chathuri Fernando'];
  const statuses = ['New', 'Contacted', 'Qualified', 'Proposal Sent', 'Won', 'Lost'];

  return (
    <>
      <DialogTitle>{lead ? 'Edit Lead' : 'Add New Lead'}</DialogTitle>
      <DialogContent>
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}
        <Grid container spacing={2} sx={{ mt: 1 }}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              fullWidth
              label="Lead Name"
              name="lead_name"
              value={formData.lead_name}
              onChange={handleChange}
              required
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              fullWidth
              label="Company Name"
              name="company_name"
              value={formData.company_name}
              onChange={handleChange}
              required
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              fullWidth
              label="Email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              fullWidth
              label="Phone Number"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              required
            />
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormControl fullWidth>
              <InputLabel>Lead Source</InputLabel>
              <Select
                name="lead_source"
                value={formData.lead_source}
                label="Lead Source"
                onChange={(e) => setFormData({ ...formData, lead_source: e.target.value })}
              >
                {leadSources.map((source) => (
                  <MenuItem key={source} value={source}>
                    {source}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormControl fullWidth>
              <InputLabel>Assigned Salesperson</InputLabel>
              <Select
                name="assigned_salesperson"
                value={formData.assigned_salesperson}
                label="Assigned Salesperson"
                onChange={(e) => setFormData({ ...formData, assigned_salesperson: e.target.value })}
              >
                {salespersons.map((person) => (
                  <MenuItem key={person} value={person}>
                    {person}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <FormControl fullWidth>
              <InputLabel>Status</InputLabel>
              <Select
                name="status"
                value={formData.status}
                label="Status"
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              >
                {statuses.map((status) => (
                  <MenuItem key={status} value={status}>
                    {status}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid size={{ xs: 12, sm: 6 }}>
            <TextField
              fullWidth
              label="Estimated Deal Value"
              name="estimated_deal_value"
              type="number"
              value={formData.estimated_deal_value}
              onChange={handleChange}
              required
            />
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleSubmit} variant="contained">
          {lead ? 'Update' : 'Create'}
        </Button>
      </DialogActions>
    </>
  );
};

export default LeadForm;