
import React, { useState, useEffect } from 'react';
import { getLeads } from '../services/dataService';
import { Lead } from '../types';
import { Badge, GlassButton } from './ui/GlassComponents';
import { Filter, Download, MoreHorizontal, User } from 'lucide-react';

const Leads = () => {
  const [leads, setLeads] = useState<Lead[]>([]);

  useEffect(() => {
    getLeads().then(setLeads);
  }, []);

  return (
    <div className="p-8 h-full flex flex-col bg-white">
      <div className="flex justify-between items-center mb-6">
        <div>
           <h1 className="text-2xl font-semibold text-gray-900">Leads</h1>
           <p className="text-gray-500 text-sm mt-1">Database of all registered contacts.</p>
        </div>
        <div className="flex gap-2">
          <GlassButton variant="secondary" className="gap-2 h-9">
            <Filter size={14} /> Filter
          </GlassButton>
          <GlassButton variant="secondary" className="gap-2 h-9">
            <Download size={14} /> Export
          </GlassButton>
        </div>
      </div>

      <div className="border border-gray-200 rounded-md overflow-hidden flex-1 flex flex-col">
        <div className="overflow-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-gray-50/50 sticky top-0 z-10">
              <tr className="border-b border-gray-200 text-xs font-medium text-gray-500 uppercase tracking-wide">
                <th className="px-6 py-3 font-medium">Name</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium">Value</th>
                <th className="px-6 py-3 font-medium">Owner</th>
                <th className="px-6 py-3 font-medium">Source</th>
                <th className="px-6 py-3 font-medium text-right"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {leads.map((lead) => (
                <tr key={lead.id} className="hover:bg-gray-50/80 transition-colors group cursor-pointer">
                  <td className="px-6 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-sm bg-gray-900 text-white flex items-center justify-center text-xs font-bold">
                        {lead.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">{lead.name}</p>
                        <p className="text-xs text-gray-500">{lead.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-3">
                    <Badge color={
                      lead.status === 'Won' ? 'green' : 
                      lead.status === 'Lost' ? 'slate' : 
                      lead.status === 'New' ? 'blue' : 'amber'
                    }>
                      {lead.status}
                    </Badge>
                  </td>
                  <td className="px-6 py-3 text-sm text-gray-700 font-medium">
                    ${lead.value.toLocaleString()}
                  </td>
                  <td className="px-6 py-3">
                    <div className="flex items-center gap-2">
                      <User size={14} className="text-gray-400" />
                      <span className="text-sm text-gray-600">{lead.owner}</span>
                    </div>
                  </td>
                  <td className="px-6 py-3 text-sm text-gray-500">
                    {lead.source}
                  </td>
                  <td className="px-6 py-3 text-right">
                    <button className="text-gray-400 hover:text-gray-900 p-1 rounded hover:bg-gray-100 transition-colors">
                      <MoreHorizontal size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Leads;
