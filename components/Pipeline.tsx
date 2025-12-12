
import React, { useState, useEffect } from 'react';
import { getLeads, updateLeadStatus, PIPELINE_STAGES } from '../services/dataService';
import { Lead, LeadStatus } from '../types';
import { MoreHorizontal, Plus } from 'lucide-react';

const Pipeline = () => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [draggedLeadId, setDraggedLeadId] = useState<string | null>(null);

  useEffect(() => {
    getLeads().then((data) => {
      setLeads(data);
      setLoading(false);
    });
  }, []);

  const handleDragStart = (e: React.DragEvent, leadId: string) => {
    setDraggedLeadId(leadId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = async (e: React.DragEvent, stageId: LeadStatus) => {
    e.preventDefault();
    if (!draggedLeadId) return;

    const leadToUpdate = leads.find(l => l.id === draggedLeadId);
    if (leadToUpdate && leadToUpdate.status !== stageId) {
       const updatedLeads = leads.map(l => 
         l.id === draggedLeadId ? { ...l, status: stageId } : l
       );
       setLeads(updatedLeads);
       await updateLeadStatus(draggedLeadId, stageId);
    }
    setDraggedLeadId(null);
  };

  if (loading) return <div className="p-8 text-gray-400 text-sm">Loading pipeline...</div>;

  return (
    <div className="h-full flex flex-col p-8 overflow-hidden bg-white">
      <div className="flex justify-between items-center mb-6 border-b border-gray-200 pb-4">
        <h1 className="text-2xl font-semibold text-gray-900">Pipeline</h1>
      </div>

      <div className="flex-1 overflow-x-auto overflow-y-hidden">
        <div className="flex gap-4 h-full min-w-max pb-4">
          {PIPELINE_STAGES.map((stage) => {
            const stageLeads = leads.filter(l => l.status === stage.id);
            const totalValue = stageLeads.reduce((acc, curr) => acc + curr.value, 0);

            return (
              <div 
                key={stage.id} 
                className="w-72 flex flex-col h-full bg-gray-50/50 rounded-lg border border-gray-200"
                onDragOver={handleDragOver}
                onDrop={(e) => handleDrop(e, stage.id)}
              >
                {/* Column Header */}
                <div className="flex items-center justify-between p-3 border-b border-gray-100 bg-white rounded-t-lg">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-gray-700 text-xs uppercase tracking-wider">{stage.name}</span>
                    <span className="text-xs text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded-sm border border-gray-200">{stageLeads.length}</span>
                  </div>
                </div>

                {/* Drop Zone / Cards */}
                <div className="flex-1 overflow-y-auto p-2 scrollbar-hide space-y-2">
                  {stageLeads.map((lead) => (
                    <div
                      key={lead.id}
                      draggable
                      onDragStart={(e) => handleDragStart(e, lead.id)}
                      className="group bg-white border border-gray-200 shadow-sm hover:shadow-md hover:border-gray-300 rounded-md p-3 cursor-grab active:cursor-grabbing transition-all duration-200"
                    >
                      <div className="flex justify-between items-start mb-1">
                        <span className="text-xs font-medium text-gray-500 uppercase">{lead.company}</span>
                        <button className="opacity-0 group-hover:opacity-100 text-gray-400 hover:text-gray-600 transition-opacity">
                          <MoreHorizontal size={14} />
                        </button>
                      </div>
                      <h4 className="text-sm font-medium text-gray-900 mb-2 truncate">{lead.name}</h4>
                      
                      <div className="flex items-center justify-between mt-2">
                         <span className="text-xs font-semibold text-gray-700">
                           ${lead.value.toLocaleString()}
                         </span>
                         {lead.tags.length > 0 && (
                           <span className="text-[10px] text-gray-600 bg-gray-100 px-1.5 py-0.5 rounded-sm border border-gray-200">
                             {lead.tags[0]}
                           </span>
                         )}
                      </div>
                    </div>
                  ))}
                  
                  <button className="w-full py-2 flex items-center justify-center gap-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-md border border-dashed border-gray-200 transition-all text-xs font-medium">
                    <Plus size={14} />
                    Add Deal
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Pipeline;
