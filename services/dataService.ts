import { Lead, PipelineStage, Metric } from '../types';

// Mock Data
const MOCK_LEADS: Lead[] = [
  { id: '1', name: 'Alice Freeman', company: 'TechNova', email: 'alice@technova.io', phone: '+1 (555) 123-4567', value: 12000, status: 'New', owner: 'Self', lastActivity: '2h ago', source: 'Website', tags: ['Enterprise'] },
  { id: '2', name: 'Bob Smith', company: 'LogiChain', email: 'bob@logichain.com', phone: '+1 (555) 987-6543', value: 8500, status: 'Contacted', owner: 'Self', lastActivity: '1d ago', source: 'LinkedIn', tags: ['SaaS'] },
  { id: '3', name: 'Charlie Davis', company: 'MediCare Plus', email: 'charlie@medicare.org', phone: '+1 (555) 456-7890', value: 25000, status: 'Qualified', owner: 'Sarah J.', lastActivity: '3d ago', source: 'Referral', tags: ['Healthcare'] },
  { id: '4', name: 'Diana Prince', company: 'Global Corp', email: 'diana@global.com', phone: '+1 (555) 222-3333', value: 50000, status: 'Proposal', owner: 'Self', lastActivity: '5h ago', source: 'Outbound', tags: ['Strategic'] },
  { id: '5', name: 'Ethan Hunt', company: 'IMF Solutions', email: 'ethan@imf.gov', phone: '+1 (555) 007-0070', value: 150000, status: 'Won', owner: 'Self', lastActivity: '1w ago', source: 'Referral', tags: ['Gov'] },
  { id: '6', name: 'Fiona Gallagher', company: 'North Side', email: 'fiona@northside.com', phone: '+1 (555) 333-4444', value: 3000, status: 'Lost', owner: 'Mike R.', lastActivity: '2w ago', source: 'Ad', tags: ['SMB'] },
  { id: '7', name: 'George Miller', company: 'AutoMax', email: 'george@automax.com', phone: '+1 (555) 888-9999', value: 18000, status: 'Contacted', owner: 'Self', lastActivity: '1h ago', source: 'Website', tags: ['Automotive'] },
];

export const PIPELINE_STAGES: PipelineStage[] = [
  { id: 'New', name: 'New Lead', color: 'bg-blue-500' },
  { id: 'Contacted', name: 'Contacted', color: 'bg-indigo-500' },
  { id: 'Qualified', name: 'Qualified', color: 'bg-purple-500' },
  { id: 'Proposal', name: 'Proposal', color: 'bg-amber-500' },
  { id: 'Won', name: 'Won', color: 'bg-emerald-500' },
  { id: 'Lost', name: 'Lost', color: 'bg-slate-400' },
];

export const MOCK_METRICS: Metric[] = [
  { label: 'Pipeline Value', value: '$248.5k', trend: 12, trendDirection: 'up' },
  { label: 'Deals Won', value: '14', trend: 8, trendDirection: 'up' },
  { label: 'Win Rate', value: '32%', trend: 2, trendDirection: 'down' },
  { label: 'Avg Cycle', value: '18 days', trend: 5, trendDirection: 'up' },
];

// Service Methods (Simulating Async API)
export const getLeads = async (): Promise<Lead[]> => {
  return new Promise((resolve) => setTimeout(() => resolve([...MOCK_LEADS]), 500));
};

export const updateLeadStatus = async (leadId: string, newStatus: string): Promise<Lead | null> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const leadIndex = MOCK_LEADS.findIndex(l => l.id === leadId);
      if (leadIndex > -1) {
        // In a real app we'd update the db here
        const updatedLead = { ...MOCK_LEADS[leadIndex], status: newStatus as any };
        // MOCK_LEADS[leadIndex] = updatedLead; // Don't mutate const for real in this mock
        resolve(updatedLead);
      } else {
        resolve(null);
      }
    }, 300);
  });
};

export const createLead = async (lead: Omit<Lead, 'id'>): Promise<Lead> => {
  return new Promise((resolve) => {
      setTimeout(() => {
          const newLead = { ...lead, id: Math.random().toString(36).substr(2, 9) };
          resolve(newLead);
      }, 600);
  });
};
