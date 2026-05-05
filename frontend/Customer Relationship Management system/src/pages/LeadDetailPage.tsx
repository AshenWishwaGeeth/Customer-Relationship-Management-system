import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Paper,
  Grid,
  Chip,
  Button,
  IconButton,
  Divider,
  TextField,
  List,
  ListItem,
  ListItemText,
  ListItemAvatar,
  Avatar,
  Dialog,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';
import PersonIcon from '@mui/icons-material/Person';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import BusinessIcon from '@mui/icons-material/Business';
import AttachMoneyIcon from '@mui/icons-material/AttachMoney';
import Layout from '../components/Layout/Layout';
import LeadForm from '../components/Leads/LeadForm';
import { leadService } from '../services/lead.service';
import type { Lead, Note } from '../types';
import { useAuth } from '../context/AuthContext';

const LeadDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [lead, setLead] = useState<Lead | null>(null);
  const [notes, setNotes] = useState<Note[]>([]);
  const [newNote, setNewNote] = useState('');
  const [editOpen, setEditOpen] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (id) {
      fetchLeadDetails();
      fetchNotes();
    }
  }, [id]);

  const fetchLeadDetails = async () => {
    try {
      const data = await leadService.getLeadById(parseInt(id!));
      setLead(data);
    } catch (error) {
      console.error('Error fetching lead:', error);
    }
  };

  const fetchNotes = async () => {
    try {
      const data = await leadService.getNotesByLeadId(parseInt(id!));
      setNotes(data);
    } catch (error) {
      console.error('Error fetching notes:', error);
    }
  };

  const handleAddNote = async () => {
    if (!newNote.trim()) {
      setError('Please enter a note');
      return;
    }

    try {
      await leadService.addNote(parseInt(id!), {
        note_content: newNote,
        created_by: user?.email || 'Unknown',
      });
      setNewNote('');
      setError('');
      fetchNotes();
    } catch (error) {
      console.error('Error adding note:', error);
    }
  };

  const handleStatusChange = async (newStatus: string) => {
    try {
      await leadService.updateLeadStatus(parseInt(id!), newStatus);
      fetchLeadDetails();
    } catch (error) {
      console.error('Error updating status:', error);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this lead?')) {
      await leadService.deleteLead(parseInt(id!));
      navigate('/leads');
    }
  };

  if (!lead) {
    return (
      <Layout>
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
          <Typography>Loading...</Typography>
        </Box>
      </Layout>
    );
  }

  return (
    <Layout>
      <Box sx={{ mb: 3 }}>
        <IconButton onClick={() => navigate('/leads')}>
          <ArrowBackIcon />
        </IconButton>
      </Box>

      <Grid container spacing={3}>
        {/* Lead Details */}
        <Grid size={{ xs: 12, md: 8 }}>
          <Paper sx={{ p: 3, mb: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h5" sx={{ fontWeight: 600 }}>
                {lead.lead_name}
              </Typography>
              <Box>
                <IconButton onClick={() => setEditOpen(true)} color="primary">
                  <EditIcon />
                </IconButton>
                <IconButton onClick={handleDelete} color="error">
                  <DeleteIcon />
                </IconButton>
              </Box>
            </Box>

            <Divider sx={{ my: 2 }} />

            <Box sx={{ display: 'flex', gap: 2, mb: 3, flexWrap: 'wrap' }}>
              <Button variant="outlined" size="small" onClick={() => handleStatusChange('New')}>
                New
              </Button>
              <Button variant="outlined" size="small" onClick={() => handleStatusChange('Contacted')}>
                Contacted
              </Button>
              <Button variant="outlined" size="small" onClick={() => handleStatusChange('Qualified')}>
                Qualified
              </Button>
              <Button variant="outlined" size="small" onClick={() => handleStatusChange('Proposal Sent')}>
                Proposal Sent
              </Button>
              <Button variant="outlined" size="small" onClick={() => handleStatusChange('Won')} color="success">
                Won
              </Button>
              <Button variant="outlined" size="small" onClick={() => handleStatusChange('Lost')} color="error">
                Lost
              </Button>
            </Box>

            <Grid container spacing={2}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <Typography variant="body2" color="text.secondary">Company</Typography>
                <Typography variant="body1" sx={{ mb: 2 }}>
                  <BusinessIcon sx={{ fontSize: 'small', mr: 1, verticalAlign: 'middle' }} />
                  {lead.company_name}
                </Typography>
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <Typography variant="body2" color="text.secondary">Email</Typography>
                <Typography variant="body1" sx={{ mb: 2 }}>
                  <EmailIcon sx={{ fontSize: 'small', mr: 1, verticalAlign: 'middle' }} />
                  {lead.email}
                </Typography>
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <Typography variant="body2" color="text.secondary">Phone</Typography>
                <Typography variant="body1" sx={{ mb: 2 }}>
                  <PhoneIcon sx={{ fontSize: 'small', mr: 1, verticalAlign: 'middle' }} />
                  {lead.phone}
                </Typography>
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <Typography variant="body2" color="text.secondary">Lead Source</Typography>
                <Typography variant="body1" sx={{ mb: 2 }}>
                  {lead.lead_source}
                </Typography>
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <Typography variant="body2" color="text.secondary">Assigned Salesperson</Typography>
                <Typography variant="body1" sx={{ mb: 2 }}>
                  <PersonIcon sx={{ fontSize: 'small', mr: 1, verticalAlign: 'middle' }} />
                  {lead.assigned_salesperson}
                </Typography>
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <Typography variant="body2" color="text.secondary">Estimated Deal Value</Typography>
                <Typography variant="body1" sx={{ mb: 2 }}>
                  <AttachMoneyIcon sx={{ fontSize: 'small', mr: 1, verticalAlign: 'middle' }} />
                  ${lead.estimated_deal_value?.toLocaleString()}
                </Typography>
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <Typography variant="body2" color="text.secondary">Status</Typography>
                <Chip
                  label={lead.status}
                  color={lead.status === 'Won' ? 'success' : lead.status === 'Lost' ? 'error' : 'primary'}
                  size="small"
                  sx={{ mt: 1 }}
                />
              </Grid>
            </Grid>
          </Paper>

          {/* Notes Section */}
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
              Notes
            </Typography>
            
            <Box sx={{ mb: 3 }}>
              <TextField
                fullWidth
                multiline
                rows={3}
                label="Add a note"
                value={newNote}
                onChange={(e) => setNewNote(e.target.value)}
                error={!!error}
                helperText={error}
              />
              <Button
                variant="contained"
                startIcon={<AddIcon />}
                onClick={handleAddNote}
                sx={{ mt: 1 }}
              >
                Add Note
              </Button>
            </Box>

            <List>
              {notes.map((note) => (
                <ListItem key={note.id} alignItems="flex-start">
                  <ListItemAvatar>
                    <Avatar sx={{ bgcolor: '#1976d2' }}>
                      {note.created_by?.charAt(0).toUpperCase()}
                    </Avatar>
                  </ListItemAvatar>
                  <ListItemText
                    primary={note.note_content}
                    secondary={
                      <React.Fragment>
                        <Typography component="span" variant="body2" color="text.primary">
                          {note.created_by}
                        </Typography>
                        {` — ${new Date(note.created_date!).toLocaleString()}`}
                      </React.Fragment>
                    }
                  />
                </ListItem>
              ))}
            </List>
          </Paper>
        </Grid>

        {/* Summary Card */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Paper sx={{ p: 3, bgcolor: '#f5f5f5' }}>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 600 }}>
              Summary
            </Typography>
            <Box sx={{ mb: 2 }}>
              <Typography variant="body2" color="text.secondary">Created Date</Typography>
              <Typography variant="body1">
                {new Date(lead.created_date!).toLocaleDateString()}
              </Typography>
            </Box>
            <Box sx={{ mb: 2 }}>
              <Typography variant="body2" color="text.secondary">Last Updated</Typography>
              <Typography variant="body1">
                {new Date(lead.last_updated_date!).toLocaleDateString()}
              </Typography>
            </Box>
            <Box>
              <Typography variant="body2" color="text.secondary">Total Notes</Typography>
              <Typography variant="h4" sx={{ fontWeight: 600 }}>
                {notes.length}
              </Typography>
            </Box>
          </Paper>
        </Grid>
      </Grid>

      {/* Edit Lead Dialog */}
      <Dialog open={editOpen} onClose={() => setEditOpen(false)} maxWidth="md" fullWidth>
        <LeadForm
          lead={lead}
          onClose={() => setEditOpen(false)}
          onSave={() => {
            setEditOpen(false);
            fetchLeadDetails();
          }}
        />
      </Dialog>
    </Layout>
  );
};

export default LeadDetailPage;