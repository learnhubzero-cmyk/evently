
import React, { useState, useContext, useEffect, useMemo } from 'react';
import { Project, Expense, AssignmentSide } from '../types';
import { AppContext } from '../App';
import { CORE_CATEGORIES, formatCurrency, SUPPORTED_CURRENCIES } from '../constants';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

interface Props {
  project: Project;
}

const BudgetSystem: React.FC<Props> = ({ project }) => {
  const context = useContext(AppContext);
  const [showAddModal, setShowAddModal] = useState(false);
  const [chartMode, setChartMode] = useState<'actual' | 'estimated'>('actual');
  const [newExpense, setNewExpense] = useState<Partial<Expense>>({
    name: '',
    categoryId: CORE_CATEGORIES[0].id,
    estimatedCost: 0,
    actualCost: 0,
    assignedSide: 'Shared',
    status: 'Pending'
  });

  const updateExpenses = (expenses: Expense[]) => {
    context?.saveProject({ ...project, expenses });
  };

  const handleInlineEdit = (id: string, field: keyof Expense, value: any) => {
    const updated = project.expenses.map(e => {
      if (e.id === id) {
        let val = value;
        if (field === 'actualCost' || field === 'estimatedCost') {
          val = Math.max(0, Number(value) || 0);
        }
        return { ...e, [field]: val };
      }
      return e;
    });
    updateExpenses(updated);
  };

  const toggleCateringSync = () => {
    context?.saveProject({ 
      ...project, 
      isManualCateringOverride: !project.isManualCateringOverride 
    });
  };

  // RSVP-to-Budget Sync Logic
  const confirmedCount = useMemo(() => 
    project.guests.filter(g => g.rsvpStatus === 'Confirmed').length
  , [project.guests]);

  useEffect(() => {
    if (project.isManualCateringOverride) return;

    const totalCateringCost = confirmedCount * project.perPlateCost;
    const cateringExp = project.expenses.find(e => e.categoryId === 'cat-2');

    if (cateringExp && cateringExp.actualCost !== totalCateringCost) {
      const updated = project.expenses.map(e => 
        e.id === cateringExp.id ? { ...e, actualCost: totalCateringCost } : e
      );
      context?.saveProject({ ...project, expenses: updated });
    }
  }, [confirmedCount, project.perPlateCost, project.isManualCateringOverride]);

  const addExpense = (e: React.FormEvent) => {
    e.preventDefault();
    const exp: Expense = {
      ...newExpense as Expense,
      estimatedCost: Math.max(0, newExpense.estimatedCost || 0),
      actualCost: Math.max(0, newExpense.actualCost || 0),
      id: 'exp-' + Math.random().toString(36).substr(2, 9)
    };
    updateExpenses([...project.expenses, exp]);
    setShowAddModal(false);
    setNewExpense({ name: '', categoryId: CORE_CATEGORIES[0].id, estimatedCost: 0, actualCost: 0, assignedSide: 'Shared', status: 'Pending' });
  };

  const removeExpense = (id: string) => {
    updateExpenses(project.expenses.filter(e => e.id !== id));
  };

  const totals = useMemo(() => {
    const actual = project.expenses.reduce((s, e) => s + e.actualCost, 0);
    const estimated = project.expenses.reduce((s, e) => s + e.estimatedCost, 0);
    return { actual, estimated };
  }, [project.expenses]);

  // Dynamic Chart Data based on Toggle
  const chartData = useMemo(() => {
    return CORE_CATEGORIES.map(cat => {
      const value = project.expenses
        .filter(e => e.categoryId === cat.id)
        .reduce((s, e) => s + (chartMode === 'actual' ? e.actualCost : e.estimatedCost), 0);
      return { name: cat.name, value };
    }).filter(d => d.value > 0);
  }, [project.expenses, chartMode]);

  const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4', '#475569'];
  const currencySymbol = SUPPORTED_CURRENCIES.find(c => c.code === project.currencyCode)?.symbol || '$';

  return (
    <div className="space-y-8 pb-10">
      {/* Header Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Budget Target</div>
          <div className="text-3xl font-black text-slate-900">{formatCurrency(project.budgetGoal, project.currencyCode)}</div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Actual Spend</div>
          <div className={`text-3xl font-black ${totals.actual > project.budgetGoal ? 'text-rose-600' : 'text-emerald-600'}`}>
            {formatCurrency(totals.actual, project.currencyCode)}
          </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
          <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Confirmed Guests</div>
          <div className="text-3xl font-black text-indigo-600">{confirmedCount}</div>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-50 flex items-center justify-between">
          <h3 className="text-xl font-bold text-slate-800">Expense Ledger</h3>
          <button onClick={() => setShowAddModal(true)} className="px-5 py-2.5 bg-indigo-600 text-white text-sm font-bold rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 active:scale-95">
            + Add Expense
          </button>
        </div>

        {/* Sync Controls */}
        <div className="px-6 py-4 bg-slate-50/50 border-b border-slate-100 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${project.isManualCateringOverride ? 'bg-slate-200 text-slate-500' : 'bg-indigo-100 text-indigo-600'}`}>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-slate-700">RSVP Sync Engine</span>
                <button 
                  onClick={toggleCateringSync}
                  className={`px-2 py-0.5 rounded text-[9px] font-black uppercase transition-all ${project.isManualCateringOverride ? 'bg-slate-200 text-slate-500' : 'bg-emerald-500 text-white'}`}
                >
                  {project.isManualCateringOverride ? 'Disabled' : 'Enabled'}
                </button>
              </div>
              <div className="text-[10px] text-slate-400 font-medium">Auto-updates catering actuals based on confirmed guests.</div>
            </div>
          </div>
          <div className="flex items-center gap-3 bg-white p-2 rounded-xl border border-slate-200 shadow-inner">
            <span className="text-xs font-black text-slate-400 uppercase tracking-widest ml-1">{project.currencyCode}</span>
            <input 
              type="number" 
              min="0"
              value={project.perPlateCost} 
              onChange={e => context?.saveProject({ ...project, perPlateCost: Math.max(0, Number(e.target.value)) })}
              className="w-24 px-2 py-1 bg-slate-50 border-none rounded-lg text-sm font-black text-indigo-600 focus:ring-0"
            />
            <span className="text-[10px] font-bold text-slate-400 pr-2">/ Plate</span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50/50 text-slate-400 uppercase text-[10px] font-bold tracking-widest">
              <tr>
                <th className="px-6 py-4">Item Name</th>
                <th className="px-6 py-4">Category</th>
                <th className="px-6 py-4 text-right">Estimated ({currencySymbol})</th>
                <th className="px-6 py-4 text-right">Actual ({currencySymbol})</th>
                <th className="px-6 py-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {project.expenses.map(e => {
                const isSyncedRow = e.categoryId === 'cat-2' && !project.isManualCateringOverride;
                return (
                  <tr key={e.id} className="hover:bg-slate-50/30 transition-colors group">
                    <td className="px-6 py-3">
                       <div className="relative group/input">
                         <input 
                           value={e.name} 
                           onChange={(ev) => handleInlineEdit(e.id, 'name', ev.target.value)}
                           className="w-full bg-transparent border-transparent border focus:border-indigo-300 focus:bg-white p-1 rounded transition-all text-sm font-semibold text-slate-800 focus:ring-4 focus:ring-indigo-500/5 outline-none"
                         />
                         {e.categoryId === 'cat-2' && (
                           <span className={`text-[8px] px-1.5 py-0.5 rounded-md font-black ml-2 align-middle transition-colors ${isSyncedRow ? 'bg-indigo-100 text-indigo-600' : 'bg-slate-100 text-slate-400'}`}>
                             {isSyncedRow ? 'SYNCED' : 'MANUAL'}
                           </span>
                         )}
                       </div>
                    </td>
                    <td className="px-6 py-3">
                      <select 
                        value={e.categoryId} 
                        onChange={(ev) => handleInlineEdit(e.id, 'categoryId', ev.target.value)}
                        className="bg-transparent border-transparent border focus:border-indigo-300 focus:bg-white p-1 rounded transition-all text-xs text-slate-500 font-medium cursor-pointer outline-none"
                      >
                        {CORE_CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                      </select>
                    </td>
                    <td className="px-6 py-3 text-right">
                      <input 
                        type="number"
                        min="0"
                        value={e.estimatedCost}
                        onChange={(ev) => handleInlineEdit(e.id, 'estimatedCost', ev.target.value)}
                        className="w-24 text-right bg-transparent border-transparent border focus:border-indigo-300 focus:bg-white p-1 rounded transition-all text-sm font-medium text-slate-500 outline-none"
                      />
                    </td>
                    <td className="px-6 py-3 text-right">
                      <input 
                        type="number"
                        min="0"
                        value={e.actualCost}
                        readOnly={isSyncedRow}
                        onChange={(ev) => handleInlineEdit(e.id, 'actualCost', ev.target.value)}
                        className={`w-24 text-right border focus:border-indigo-300 focus:bg-white p-1 rounded transition-all text-sm font-bold text-slate-800 outline-none ${isSyncedRow ? 'bg-slate-50 cursor-not-allowed border-transparent' : 'bg-transparent border-transparent'}`}
                      />
                    </td>
                    <td className="px-6 py-3 text-center">
                      <button onClick={() => removeExpense(e.id)} className="text-slate-300 hover:text-rose-500 transition-colors p-2 rounded-lg hover:bg-rose-50">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Breakdown Visualization */}
      <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
          <div>
            <h3 className="text-xl font-bold text-slate-800">Category Allocation Breakdown</h3>
            <p className="text-xs text-slate-400 mt-1">Visualize how your funds are distributed across the event.</p>
          </div>
          <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
            <button 
              onClick={() => setChartMode('estimated')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${chartMode === 'estimated' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'}`}
            >
              Planned
            </button>
            <button 
              onClick={() => setChartMode('actual')}
              className={`px-4 py-2 rounded-lg text-xs font-bold transition-all ${chartMode === 'actual' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500'}`}
            >
              Actual Spend
            </button>
          </div>
        </div>

        <div className="h-[400px] flex flex-col md:flex-row items-center gap-12">
          {chartData.length > 0 ? (
            <>
              <div className="flex-1 w-full h-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie 
                      data={chartData} 
                      innerRadius={80} 
                      outerRadius={120} 
                      paddingAngle={8} 
                      dataKey="value"
                      stroke="none"
                    >
                      {chartData.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
                    </Pie>
                    <Tooltip 
                      formatter={(value: number) => formatCurrency(value, project.currencyCode)}
                      contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }}
                    />
                    <Legend verticalAlign="middle" align="right" layout="vertical" />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="w-full md:w-64 space-y-4">
                <div className="p-4 bg-indigo-50 rounded-2xl border border-indigo-100">
                  <div className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-1">Top Category</div>
                  <div className="text-lg font-black text-indigo-700 truncate">
                    {chartData.reduce((prev, current) => (prev.value > current.value) ? prev : current).name}
                  </div>
                </div>
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Active Categories</div>
                  <div className="text-lg font-black text-slate-700">{chartData.length} Items</div>
                </div>
              </div>
            </>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center text-slate-300 italic">
               <svg className="w-16 h-16 mb-4 text-slate-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M11 3.055A9.001 9.001 0 1020.945 13H11V3.055z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M20.488 9H15V3.512A9.025 9.025 0 0120.488 9z" /></svg>
               <p>No {chartMode} data to visualize yet.</p>
               <p className="text-xs mt-1">Start entering costs in the ledger above.</p>
            </div>
          )}
        </div>
      </div>

      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="p-6 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-800">New Expense Item</h2>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-600 transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            <form onSubmit={addExpense} className="p-8 space-y-6">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Item Name</label>
                <input required value={newExpense.name} onChange={e => setNewExpense({...newExpense, name: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none" placeholder="e.g. Wedding Hall Deposit" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Category</label>
                  <select value={newExpense.categoryId} onChange={e => setNewExpense({...newExpense, categoryId: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none">
                    {CORE_CATEGORIES.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                  </select>
                </div>
                {project.isSideSplitEnabled && (
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Assign To</label>
                    <select value={newExpense.assignedSide} onChange={e => setNewExpense({...newExpense, assignedSide: e.target.value as AssignmentSide})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none">
                      <option value="Shared">Shared</option>
                      <option value="Bride">Bride Side</option>
                      <option value="Groom">Groom Side</option>
                    </select>
                  </div>
                )}
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Estimated Cost</label>
                  <input type="number" min="0" required value={newExpense.estimatedCost} onChange={e => setNewExpense({...newExpense, estimatedCost: Math.max(0, Number(e.target.value))})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Actual Cost</label>
                  <input type="number" min="0" required value={newExpense.actualCost} onChange={e => setNewExpense({...newExpense, actualCost: Math.max(0, Number(e.target.value))})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20 outline-none" />
                </div>
              </div>
              <button type="submit" className="w-full py-4 bg-indigo-600 text-white font-bold rounded-xl shadow-lg hover:bg-indigo-700 transition-all active:scale-[0.98]">Save to Ledger</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default BudgetSystem;
