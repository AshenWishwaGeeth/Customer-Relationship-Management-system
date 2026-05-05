import api from './api';
import type { Lead, Note, DashboardData } from '../types';

export const leadService = {
  // Lead CRUD
  getLeads: async (): Promise<Lead[]> => {
    const response = await api.get('/leads');
    return response.data;
  },

  getLeadById: async (id: number): Promise<Lead> => {
    const response = await api.get(`/leads/${id}`);
    return response.data;
  },

  createLead: async (lead: Lead): Promise<Lead> => {
    const response = await api.post('/leads', lead);
    return response.data;
  },

  updateLead: async (id: number, lead: Lead): Promise<Lead> => {
    const response = await api.put(`/leads/${id}`, lead);
    return response.data;
  },

  deleteLead: async (id: number): Promise<void> => {
    await api.delete(`/leads/${id}`);
  },

  updateLeadStatus: async (id: number, status: string): Promise<Lead> => {
    const lead = await leadService.getLeadById(id);
    lead.status = status;
    return leadService.updateLead(id, lead);
  },

  // Notes
  getNotesByLeadId: async (leadId: number): Promise<Note[]> => {
    const response = await api.get(`/notes/${leadId}`);
    return response.data;
  },

  addNote: async (leadId: number, note: Partial<Note>): Promise<Note> => {
    const response = await api.post('/notes', { ...note, lead_id: leadId });
    return response.data;
  },

  // Dashboard - Make sure this method exists
  getDashboardData: async (): Promise<DashboardData> => {
    const response = await api.get('/dashboard');
    return response.data;
  },
};