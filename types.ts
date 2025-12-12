
export type LeadStatus = 'New' | 'Contacted' | 'Qualified' | 'Proposal' | 'Won' | 'Lost';

export interface Lead {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  value: number;
  status: LeadStatus;
  owner: string;
  lastActivity: string;
  source: string;
  tags: string[];
}

export interface PipelineStage {
  id: LeadStatus;
  name: string;
  color: string;
}

export interface Metric {
  label: string;
  value: string;
  trend: number; // percentage
  trendDirection: 'up' | 'down';
}

export interface User {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
}

export interface List {
  id: string;
  name: string;
  count: number;
  type: 'Static' | 'Dynamic';
  updatedAt: string;
}

export interface Invoice {
  id: string;
  date: string;
  amount: number;
  status: 'Paid' | 'Pending' | 'Overdue';
  pdfUrl: string;
}
