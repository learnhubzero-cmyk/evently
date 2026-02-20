
import React, { useState, useContext } from 'react';
import { Project, Vendor } from '../types';
import { AppContext } from '../App';
import { CORE_CATEGORIES, formatCurrency } from '../constants';

interface Props {
  project: Project;
}

const VendorSystem: React.FC<Props> = ({ project }) => {
  const context = useContext(AppContext);
  const [newVendor, setNewVendor] = useState<Partial<Vendor>>({
    name: '',
    category: CORE_CATEGORIES[0].name,
    contact: '',
    totalCost: 0,
    paidAmount: 0,
    notes: ''
  });

  const updateVendors = (vendors: Vendor[]) => {
    context?.saveProject({ ...project, vendors });
  };

  const addVendor = (e: React.FormEvent) => {
    e.preventDefault();
    const v: Vendor = {
      ...newVendor as Vendor,
      id: 'vnd-' + Math.random().toString(36).substr(2, 9)
    };
    updateVendors([...project.vendors, v]);
    setNewVendor({ name: '', category: CORE_CATEGORIES[0].name, contact: '', totalCost: 0, paidAmount: 0, notes: '' });
  };

  const removeVendor = (id: string) => {
    updateVendors(project.vendors.filter(v => v.id !== id));
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h3 className="text-2xl font-bold text-slate-800">Vendor Management</h3>
        <button 
          onClick={() => {
            const el = document.getElementById('add-vendor-form');
            el?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="bg-white px-6 py-3 border border-slate-200 rounded-xl text-indigo-600 font-bold hover:bg-slate-50 transition-all shadow-sm"
        >
          Book New Vendor
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {project.vendors.map(v => (
          <div key={v.id} className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col">
            <div className="flex items-start justify-between mb-4">
              <div>
                <span className="px-2 py-1 bg-indigo-50 text-indigo-600 text-[10px] font-bold uppercase rounded-md mb-2 inline-block">
                  {v.category}
                </span>
                <h4 className="text-lg font-bold text-slate-800 truncate max-w-[180px]">{v.name}</h4>
              </div>
              <button onClick={() => removeVendor(v.id)} className="text-slate-300 hover:text-rose-500 transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
              </button>
            </div>
            
            <div className="text-sm text-slate-500 space-y-2 mb-6">
              <div className="flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                <span className="truncate">{v.contact}</span>
              </div>
              {v.notes && (
                <div className="flex items-start gap-2 italic">
                  <svg className="w-4 h-4 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" /></svg>
                  <span className="line-clamp-2">{v.notes}</span>
                </div>
              )}
            </div>

            <div className="mt-auto pt-4 border-t border-slate-50">
              <div className="flex justify-between text-sm mb-1">
                <span className="text-slate-400">Payment Status</span>
                <span className="font-bold text-slate-700">
                  {v.totalCost > 0 ? Math.round((v.paidAmount / v.totalCost) * 100) : 0}%
                </span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div className="bg-emerald-500 h-full transition-all" style={{ width: `${v.totalCost > 0 ? (v.paidAmount / v.totalCost) * 100 : 0}%` }}></div>
              </div>
              <div className="flex justify-between mt-3 gap-2">
                <div>
                  <div className="text-[10px] text-slate-400 font-bold uppercase">Total</div>
                  <div className="font-bold text-slate-800 text-sm whitespace-nowrap">{formatCurrency(v.totalCost, project.currencyCode)}</div>
                </div>
                <div className="text-right">
                  <div className="text-[10px] text-slate-400 font-bold uppercase">Paid</div>
                  <div className="font-bold text-emerald-600 text-sm whitespace-nowrap">{formatCurrency(v.paidAmount, project.currencyCode)}</div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div id="add-vendor-form" className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm max-w-2xl mx-auto">
        <h3 className="text-xl font-bold text-slate-800 mb-6">Vendor Registration</h3>
        <form onSubmit={addVendor} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="col-span-full">
            <label className="block text-sm font-semibold text-slate-700 mb-2">Vendor Name</label>
            <input required value={newVendor.name} onChange={e => setNewVendor({...newVendor, name: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20" placeholder="e.g. Royal Banquet Hall" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Category</label>
            <select value={newVendor.category} onChange={e => setNewVendor({...newVendor, category: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl">
              {CORE_CATEGORIES.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Contact Info</label>
            <input required value={newVendor.contact} onChange={e => setNewVendor({...newVendor, contact: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20" placeholder="Phone or Email" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Contract Amount</label>
            <input type="number" required value={newVendor.totalCost} onChange={e => setNewVendor({...newVendor, totalCost: Number(e.target.value)})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20" />
          </div>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-2">Paid Amount</label>
            <input type="number" required value={newVendor.paidAmount} onChange={e => setNewVendor({...newVendor, paidAmount: Number(e.target.value)})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20" />
          </div>
          <div className="col-span-full">
            <label className="block text-sm font-semibold text-slate-700 mb-2">Notes</label>
            <textarea value={newVendor.notes} onChange={e => setNewVendor({...newVendor, notes: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20" rows={3} placeholder="Special instructions or contract details..."></textarea>
          </div>
          <button type="submit" className="col-span-full py-4 bg-indigo-600 text-white font-bold rounded-xl shadow-lg hover:bg-indigo-700 transition-all mt-4">
            Save Vendor Profile
          </button>
        </form>
      </div>
    </div>
  );
};

export default VendorSystem;
