
import React, { useState } from 'react';
import { GlassCard } from './ui/GlassComponents';
import { MOCK_METRICS } from '../services/dataService';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, AreaChart, Area } from 'recharts';
import { ArrowUpRight, ArrowDownRight, MoreHorizontal, Calendar } from 'lucide-react';

const MetricCard: React.FC<{ metric: any }> = ({ metric }) => (
  <GlassCard className="flex flex-col justify-between h-28 p-5">
    <div className="flex justify-between items-start">
      <span className="text-gray-500 text-xs font-medium uppercase tracking-wide">{metric.label}</span>
      <span className={`flex items-center text-xs font-medium px-1.5 py-0.5 rounded-sm ${
        metric.trendDirection === 'up' ? 'text-green-600 bg-green-50' : 'text-red-600 bg-red-50'
      }`}>
        {metric.trendDirection === 'up' ? <ArrowUpRight size={12} className="mr-1" /> : <ArrowDownRight size={12} className="mr-1" />}
        {metric.trend}%
      </span>
    </div>
    <div className="mt-2">
      <h3 className="text-2xl font-semibold text-gray-900 tracking-tight">{metric.value}</h3>
    </div>
  </GlassCard>
);

const data = [
  { name: 'Mon', value: 4000 },
  { name: 'Tue', value: 3000 },
  { name: 'Wed', value: 5000 },
  { name: 'Thu', value: 2780 },
  { name: 'Fri', value: 1890 },
  { name: 'Sat', value: 2390 },
  { name: 'Sun', value: 3490 },
];

const pipelineData = [
  { name: 'New', value: 12 },
  { name: 'Contacted', value: 8 },
  { name: 'Qualified', value: 15 },
  { name: 'Proposal', value: 6 },
  { name: 'Won', value: 4 },
];

const Dashboard = () => {
  const [metrics] = useState(MOCK_METRICS);

  return (
    <div className="p-8 space-y-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-end border-b border-gray-200 pb-5">
        <div>
          <h1 className="text-2xl font-semibold text-gray-900">Dashboard</h1>
          <p className="text-gray-500 text-sm mt-1">Real-time overview of business performance.</p>
        </div>
        <button className="flex items-center gap-2 text-sm text-gray-600 bg-white border border-gray-200 px-3 py-1.5 rounded-md hover:bg-gray-50 shadow-sm">
          <Calendar size={14} />
          Last 7 Days
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m, i) => (
          <MetricCard key={i} metric={m} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <GlassCard className="lg:col-span-2 min-h-[400px]">
          <div className="mb-6 flex justify-between items-center">
             <h3 className="font-medium text-gray-900 text-sm">Revenue Forecast</h3>
             <button className="text-gray-400 hover:text-gray-600"><MoreHorizontal size={16} /></button>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#111827" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#111827" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: '#6b7280', fontSize: 12}} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#ffffff', borderRadius: '6px', border: '1px solid #e5e7eb', boxShadow: '0 2px 8px rgba(0,0,0,0.05)' }} 
                  itemStyle={{ color: '#111827', fontSize: '12px', fontWeight: 500 }}
                  cursor={{ stroke: '#9ca3af', strokeWidth: 1, strokeDasharray: '4 4' }}
                />
                <Area type="monotone" dataKey="value" stroke="#111827" strokeWidth={2} fillOpacity={1} fill="url(#colorValue)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard className="min-h-[400px]">
           <div className="mb-6 flex justify-between items-center">
             <h3 className="font-medium text-gray-900 text-sm">Pipeline Stages</h3>
             <button className="text-gray-400 hover:text-gray-600"><MoreHorizontal size={16} /></button>
           </div>
           <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={pipelineData} layout="vertical" barGap={2}>
                <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#f3f4f6" />
                <XAxis type="number" hide />
                <YAxis dataKey="name" type="category" width={90} tick={{fill: '#4b5563', fontSize: 12}} axisLine={false} tickLine={false} />
                <Tooltip cursor={{fill: '#f9fafb'}} contentStyle={{ borderRadius: '6px', border: '1px solid #e5e7eb', boxShadow: '0 2px 4px rgba(0,0,0,0.05)' }} />
                <Bar dataKey="value" fill="#374151" radius={[0, 4, 4, 0]} barSize={20} />
              </BarChart>
            </ResponsiveContainer>
           </div>
        </GlassCard>
      </div>
    </div>
  );
};

export default Dashboard;
