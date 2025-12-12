
import React from 'react';
import { Search, Bell, Plus, HelpCircle } from 'lucide-react';
import { GlassButton } from './ui/GlassComponents';

const Topbar = ({ onNewLead }: { onNewLead: () => void }) => {
  return (
    <header className="h-14 px-8 flex items-center justify-between sticky top-0 z-10 bg-white border-b border-gray-200">
      <div className="flex items-center gap-4 w-1/3">
        <div className="relative w-full max-w-sm hidden md:block group">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-gray-600" size={16} />
          <input 
            placeholder="Search..." 
            className="w-full pl-9 pr-8 bg-gray-50 border border-transparent rounded-md px-3 py-1.5 text-sm text-gray-900 placeholder-gray-500 focus:bg-white focus:border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-100 transition-all" 
          />
          <div className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[10px] text-gray-400 font-mono border border-gray-200 rounded px-1 bg-white">/</div>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button className="p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-md transition-colors">
          <HelpCircle size={18} />
        </button>
        <button className="relative p-2 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-md transition-colors mr-2">
          <Bell size={18} />
          <span className="absolute top-2 right-2 w-1.5 h-1.5 bg-red-500 rounded-full border border-white"></span>
        </button>

        <GlassButton variant="primary" onClick={onNewLead} className="h-8">
          <Plus size={16} />
          <span className="hidden sm:inline">New Lead</span>
        </GlassButton>
      </div>
    </header>
  );
};

export default Topbar;
