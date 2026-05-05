export interface User {
  id: number;
  email: string;
  name?: string;
}

export interface Lead {
  id?: number;
  lead_name: string;
  company_name: string;
  email: string;
  phone: string;
  lead_source: string;
  assigned_salesperson: string;
  status: string;
  estimated_deal_value: number;
  created_date?: string;
  last_updated_date?: string;
}

export interface Note {
  id?: number;
  lead_id: number;
  note_content: string;
  created_by: string;
  created_date?: string;
}

export interface DashboardData {
  total_leads: number;
  new_leads: number;
  qualified_leads: number;
  won_leads: number;
  lost_leads: number;
  total_estimated_value: number;
  total_won_value: number;
}

export interface ApiResponse<T = any> {
  success?: boolean;
  data?: T;
  token?: string;
  msg?: string;
  user?: User;
}