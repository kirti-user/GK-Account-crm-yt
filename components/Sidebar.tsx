
import React from 'react';
import { LayoutDashboard, KanbanSquare, Users, List, CreditCard, Settings, Box } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

const NavItem: React.FC<{ to: string, icon: any, label: string, active: boolean }> = ({ to, icon: Icon, label, active }) => (
  <Link
    to={to}
    className={`group flex items-center gap-3 px-3 py-2 rounded-md transition-all duration-200 ${
      active 
        ? 'bg-gray-100 text-gray-900 font-medium' 
        : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
    }`}
  >
    <Icon size={18} strokeWidth={active ? 2 : 1.5} className={active ? "text-gray-900" : "text-gray-500 group-hover:text-gray-700"} />
    <span className="hidden lg:block text-sm">{label}</span>
  </Link>
);

const Sidebar = () => {
  const location = useLocation();

  const navItems = [
    { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/pipeline', icon: KanbanSquare, label: 'Pipeline' },
    { to: '/leads', icon: Users, label: 'Leads' },
    { to: '/lists', icon: List, label: 'Lists' },
    { to: '/billing', icon: CreditCard, label: 'Billing' },
    { to: '/settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <aside className="fixed left-0 top-0 h-full w-[72px] lg:w-64 bg-gray-50/50 border-r border-gray-200 z-20 flex flex-col pt-6 pb-6 px-3">
      <div className="flex items-center gap-3 px-3 mb-8">
        <div className="w-8 h-8 bg-gray-900 rounded-md flex items-center justify-center text-white shadow-sm">
          <Box size={18} strokeWidth={2} />
        </div>
        <span className="hidden lg:block text-base font-semibold tracking-tight text-gray-900">Lumina</span>
      </div>

      <nav className="flex-1 flex flex-col gap-0.5">
        {navItems.map((item) => (
          <NavItem 
            key={item.to} 
            to={item.to} 
            icon={item.icon} 
            label={item.label} 
            active={location.pathname === item.to} 
          />
        ))}
      </nav>

      <div className="mt-auto pt-4 border-t border-gray-200">
        <div className="flex items-center gap-3 px-2 py-2">
          <div className="w-8 h-8 rounded-md bg-gray-200 flex-shrink-0 overflow-hidden border border-gray-300">
            <img src="https://picsum.photos/100/100" alt="User" className="w-full h-full object-cover grayscale" />
          </div>
          <div className="hidden lg:block min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">Alex Founder</p>
            <p className="text-xs text-gray-500 truncate">Pro Workspace</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
