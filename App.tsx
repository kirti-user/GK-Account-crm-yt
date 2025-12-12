
import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import Dashboard from './components/Dashboard';
import Pipeline from './components/Pipeline';
import Leads from './components/Leads';
import Lists from './components/Lists';
import Billing from './components/Billing';
import Settings from './components/Settings';
import NewLeadModal from './components/NewLeadModal';

const AppLayout = ({ children }: { children?: React.ReactNode }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="flex h-screen w-full overflow-hidden font-sans text-gray-900 bg-white">
      <Sidebar />
      <main className="flex-1 flex flex-col ml-[72px] lg:ml-64 relative z-0 overflow-hidden bg-white">
        <Topbar onNewLead={() => setIsModalOpen(true)} />
        <div className="flex-1 overflow-auto scroll-smooth">
          {children}
        </div>
      </main>

      <NewLeadModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSuccess={() => {
           console.log("Lead created!");
        }} 
      />
    </div>
  );
};

function App() {
  return (
    <Router>
      <AppLayout>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/pipeline" element={<Pipeline />} />
          <Route path="/leads" element={<Leads />} />
          <Route path="/lists" element={<Lists />} />
          <Route path="/billing" element={<Billing />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AppLayout>
    </Router>
  );
}

export default App;
