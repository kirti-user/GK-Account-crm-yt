
import React from 'react';
import { GlassCard, GlassButton, GlassInput } from './ui/GlassComponents';
import { User, Bell, Shield, Box } from 'lucide-react';

const Settings = () => {
  return (
    <div className="flex h-full bg-white">
      {/* Settings Sidebar */}
      <div className="w-64 border-r border-gray-200 p-6 flex flex-col gap-1">
        <h2 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-4 px-2">Settings</h2>
        <button className="flex items-center gap-3 px-3 py-2 bg-gray-100 text-gray-900 rounded-md text-sm font-medium">
          <User size={16} /> Profile
        </button>
        <button className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded-md text-sm font-medium transition-colors">
          <Box size={16} /> Workspace
        </button>
        <button className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded-md text-sm font-medium transition-colors">
          <Bell size={16} /> Notifications
        </button>
        <button className="flex items-center gap-3 px-3 py-2 text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded-md text-sm font-medium transition-colors">
          <Shield size={16} /> Security
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 p-12 overflow-y-auto">
        <div className="max-w-2xl">
           <h1 className="text-2xl font-semibold text-gray-900 mb-8">Profile Settings</h1>
           
           <div className="flex items-center gap-6 mb-10">
             <div className="w-20 h-20 rounded-full bg-gray-200 border-4 border-white shadow-sm overflow-hidden">
                <img src="https://picsum.photos/200/200" className="w-full h-full object-cover" />
             </div>
             <div>
               <GlassButton variant="secondary" className="mb-1">Change Avatar</GlassButton>
               <p className="text-xs text-gray-500 mt-1">JPG, GIF or PNG. Max 1MB.</p>
             </div>
           </div>

           <form className="space-y-6">
             <div className="grid grid-cols-2 gap-6">
               <div className="space-y-1.5">
                 <label className="text-sm font-medium text-gray-700">First Name</label>
                 <GlassInput defaultValue="Alex" />
               </div>
               <div className="space-y-1.5">
                 <label className="text-sm font-medium text-gray-700">Last Name</label>
                 <GlassInput defaultValue="Founder" />
               </div>
             </div>

             <div className="space-y-1.5">
               <label className="text-sm font-medium text-gray-700">Email Address</label>
               <GlassInput defaultValue="alex@lumina.com" type="email" />
             </div>
             
             <div className="space-y-1.5">
               <label className="text-sm font-medium text-gray-700">Role</label>
               <GlassInput defaultValue="Administrator" disabled className="bg-gray-50 text-gray-500" />
             </div>

             <div className="pt-6 border-t border-gray-200 flex justify-end gap-3">
               <GlassButton variant="ghost" type="button">Cancel</GlassButton>
               <GlassButton variant="primary" type="submit">Save Changes</GlassButton>
             </div>
           </form>
        </div>
      </div>
    </div>
  );
};

export default Settings;
