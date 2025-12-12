
import React, { useState } from 'react';
import { X } from 'lucide-react';
import { GlassButton, GlassInput } from './ui/GlassComponents';
import { createLead } from '../services/dataService';
import { LeadStatus } from '../types';

interface NewLeadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

const NewLeadModal = ({ isOpen, onClose, onSuccess }: NewLeadModalProps) => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    value: '',
    status: 'New' as LeadStatus,
  });
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await createLead({
      ...formData,
      value: Number(formData.value),
      phone: '',
      owner: 'Self',
      lastActivity: 'Just now',
      source: 'Manual',
      tags: [],
    });
    setLoading(false);
    onSuccess();
    onClose();
    setFormData({ name: '', company: '', email: '', value: '', status: 'New' });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-white/80 transition-opacity" onClick={onClose}></div>
      <div className="relative w-full max-w-lg bg-white border border-gray-200 shadow-2xl rounded-lg p-8 animate-in fade-in zoom-in-95 duration-200">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-md transition-colors"
        >
          <X size={20} />
        </button>
        
        <h2 className="text-xl font-semibold text-gray-900 mb-6">Add New Lead</h2>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">Full Name</label>
              <GlassInput 
                required 
                placeholder="Jane Doe" 
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">Company</label>
              <GlassInput 
                required 
                placeholder="Acme Inc." 
                value={formData.company}
                onChange={e => setFormData({...formData, company: e.target.value})}
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">Email Address</label>
            <GlassInput 
              type="email" 
              required 
              placeholder="jane@acme.com" 
              value={formData.email}
              onChange={e => setFormData({...formData, email: e.target.value})}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
             <div className="space-y-1">
                <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">Value ($)</label>
                <GlassInput 
                  type="number" 
                  placeholder="5000" 
                  value={formData.value}
                  onChange={e => setFormData({...formData, value: e.target.value})}
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">Stage</label>
                <select 
                  className="w-full bg-white border border-gray-200 rounded-md px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-1 focus:ring-gray-900"
                  value={formData.status}
                  onChange={e => setFormData({...formData, status: e.target.value as LeadStatus})}
                >
                  <option value="New">New Lead</option>
                  <option value="Contacted">Contacted</option>
                  <option value="Qualified">Qualified</option>
                  <option value="Proposal">Proposal</option>
                </select>
              </div>
          </div>

          <div className="pt-6 flex justify-end gap-3 border-t border-gray-100 mt-6">
            <GlassButton type="button" variant="secondary" onClick={onClose}>Cancel</GlassButton>
            <GlassButton type="submit" variant="primary" disabled={loading}>
              {loading ? 'Creating...' : 'Create Lead'}
            </GlassButton>
          </div>
        </form>
      </div>
    </div>
  );
};

export default NewLeadModal;
