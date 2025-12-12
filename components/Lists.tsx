
import React from 'react';
import { GlassCard, GlassButton, Badge } from './ui/GlassComponents';
import { List as ListIcon, MoreHorizontal, Plus, Filter } from 'lucide-react';
import { List } from '../types';

const MOCK_LISTS: List[] = [
  { id: '1', name: 'Q3 Outreach Campaign', count: 124, type: 'Static', updatedAt: '2h ago' },
  { id: '2', name: 'VIP Clients > $10k', count: 45, type: 'Dynamic', updatedAt: '1d ago' },
  { id: '3', name: 'Cold Leads - Re-engage', count: 890, type: 'Static', updatedAt: '5d ago' },
  { id: '4', name: 'SaaS Tech Founders', count: 212, type: 'Dynamic', updatedAt: '3h ago' },
];

const Lists = () => {
  return (
    <div className="p-8 h-full bg-white">
      <div className="flex justify-between items-center mb-8">
        <div>
           <h1 className="text-2xl font-semibold text-gray-900">Lists</h1>
           <p className="text-gray-500 text-sm mt-1">Segmented groups of contacts for targeted actions.</p>
        </div>
        <GlassButton variant="primary">
            <Plus size={16} /> New List
        </GlassButton>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {MOCK_LISTS.map((list) => (
          <GlassCard key={list.id} className="hover:border-gray-300 cursor-pointer group">
            <div className="flex justify-between items-start mb-4">
              <div className="w-10 h-10 rounded-md bg-gray-100 flex items-center justify-center text-gray-600">
                <ListIcon size={20} />
              </div>
              <button className="text-gray-400 hover:text-gray-600">
                <MoreHorizontal size={18} />
              </button>
            </div>
            
            <h3 className="text-lg font-medium text-gray-900 mb-1 group-hover:text-black">{list.name}</h3>
            <p className="text-sm text-gray-500 mb-4">Updated {list.updatedAt}</p>
            
            <div className="flex items-center justify-between border-t border-gray-100 pt-4">
              <span className="text-sm font-medium text-gray-900">{list.count} leads</span>
              <Badge color={list.type === 'Dynamic' ? 'blue' : 'slate'}>{list.type}</Badge>
            </div>
          </GlassCard>
        ))}
        
        <button className="border-2 border-dashed border-gray-200 rounded-md flex flex-col items-center justify-center p-6 text-gray-400 hover:text-gray-600 hover:border-gray-300 hover:bg-gray-50 transition-all h-full min-h-[180px]">
          <Plus size={32} strokeWidth={1.5} className="mb-2" />
          <span className="font-medium text-sm">Create new list</span>
        </button>
      </div>
    </div>
  );
};

export default Lists;
