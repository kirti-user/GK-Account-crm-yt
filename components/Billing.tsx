
import React from 'react';
import { GlassCard, GlassButton, Badge } from './ui/GlassComponents';
import { CreditCard, Download, CheckCircle, AlertCircle } from 'lucide-react';
import { Invoice } from '../types';

const MOCK_INVOICES: Invoice[] = [
  { id: 'INV-2024-001', date: 'Oct 01, 2024', amount: 49.00, status: 'Paid', pdfUrl: '#' },
  { id: 'INV-2024-002', date: 'Sep 01, 2024', amount: 49.00, status: 'Paid', pdfUrl: '#' },
  { id: 'INV-2024-003', date: 'Aug 01, 2024', amount: 49.00, status: 'Paid', pdfUrl: '#' },
];

const Billing = () => {
  return (
    <div className="p-8 max-w-5xl mx-auto space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-gray-900">Billing & Plan</h1>
        <p className="text-gray-500 text-sm mt-1">Manage your subscription and payment methods.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <GlassCard className="md:col-span-2">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h3 className="text-lg font-medium text-gray-900">Current Plan</h3>
              <p className="text-gray-500 text-sm">You are on the <strong className="text-gray-900">Pro Plan</strong>.</p>
            </div>
            <Badge color="green">Active</Badge>
          </div>
          
          <div className="flex items-baseline gap-1 mb-6">
            <span className="text-3xl font-bold text-gray-900">$49</span>
            <span className="text-gray-500">/month</span>
          </div>
          
          <div className="space-y-3 mb-8">
            <div className="flex items-center gap-3 text-sm text-gray-700">
              <CheckCircle size={16} className="text-gray-900" /> <span>Unlimited Leads</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-gray-700">
              <CheckCircle size={16} className="text-gray-900" /> <span>Advanced Analytics</span>
            </div>
            <div className="flex items-center gap-3 text-sm text-gray-700">
              <CheckCircle size={16} className="text-gray-900" /> <span>5 Team Members</span>
            </div>
          </div>
          
          <div className="flex gap-3">
             <GlassButton variant="primary">Manage Subscription</GlassButton>
             <GlassButton variant="secondary">View Usage</GlassButton>
          </div>
        </GlassCard>

        <GlassCard>
           <h3 className="text-sm font-medium text-gray-900 mb-4 uppercase tracking-wide">Payment Method</h3>
           <div className="flex items-center gap-4 mb-6 p-3 border border-gray-200 rounded-md bg-gray-50">
             <div className="w-10 h-10 bg-white rounded border border-gray-200 flex items-center justify-center">
               <CreditCard size={20} className="text-gray-700" />
             </div>
             <div>
               <p className="text-sm font-medium text-gray-900">Visa ending in 4242</p>
               <p className="text-xs text-gray-500">Expiry 12/25</p>
             </div>
           </div>
           <GlassButton variant="secondary" className="w-full">Update Method</GlassButton>
        </GlassCard>
      </div>

      <div>
        <h3 className="text-lg font-medium text-gray-900 mb-4">Invoice History</h3>
        <div className="border border-gray-200 rounded-md overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">Invoice</th>
                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">Date</th>
                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">Amount</th>
                <th className="px-6 py-3 text-xs font-medium text-gray-500 uppercase">Status</th>
                <th className="px-6 py-3 text-right"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 bg-white">
              {MOCK_INVOICES.map((inv) => (
                <tr key={inv.id} className="hover:bg-gray-50">
                  <td className="px-6 py-3 text-sm font-medium text-gray-900">{inv.id}</td>
                  <td className="px-6 py-3 text-sm text-gray-600">{inv.date}</td>
                  <td className="px-6 py-3 text-sm text-gray-600">${inv.amount.toFixed(2)}</td>
                  <td className="px-6 py-3">
                    <Badge color="green">{inv.status}</Badge>
                  </td>
                  <td className="px-6 py-3 text-right">
                    <button className="text-gray-400 hover:text-gray-900 p-1">
                      <Download size={16} />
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

export default Billing;
