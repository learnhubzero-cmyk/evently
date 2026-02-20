
import React, { useState, useContext } from 'react';
import { Project, FunctionItem } from '../types';
import { AppContext } from '../App';
import { formatCurrency } from '../constants';

interface Props {
  project: Project;
}

const FunctionSystem: React.FC<Props> = ({ project }) => {
  const context = useContext(AppContext);
  const [newFuncName, setNewFuncName] = useState('');

  const updateFunctions = (functions: FunctionItem[]) => {
    // Cascading Logic: If a function is deleted, we must handle orphaned references
    const existingIds = new Set(functions.map(f => f.id));
    
    const cleanedExpenses = project.expenses.map(e => 
      e.functionId && !existingIds.has(e.functionId) ? { ...e, functionId: 'fn-main' } : e
    );
    
    const cleanedTasks = project.tasks.map(t => 
      t.functionId && !existingIds.has(t.functionId) ? { ...t, functionId: undefined } : t
    );

    const cleanedTimeline = project.timeline.filter(ev => 
      !ev.functionId || existingIds.has(ev.functionId)
    );

    context?.saveProject({ 
      ...project, 
      functions, 
      expenses: cleanedExpenses, 
      tasks: cleanedTasks,
      timeline: cleanedTimeline
    });
  };

  const toggleFunction = (id: string) => {
    updateFunctions(project.functions.map(f => f.id === id ? { ...f, isEnabled: !f.isEnabled } : f));
  };

  const addFunction = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = newFuncName.trim();
    if (!trimmedName) return;
    
    const fn: FunctionItem = {
      id: 'fn-' + Math.random().toString(36).substr(2, 9),
      name: trimmedName,
      isEnabled: true,
      date: project.date
    };
    updateFunctions([...project.functions, fn]);
    setNewFuncName('');
  };

  const deleteFunction = (id: string) => {
    if (id === 'fn-main') return; // Protect core event
    if (window.confirm("Deleting this function will reassign its expenses to the Main Event. Continue?")) {
      updateFunctions(project.functions.filter(f => f.id !== id));
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h3 className="text-2xl font-bold text-slate-800">Event Functions</h3>
          <p className="text-slate-500">Manage sub-events like 'Cocktail Party', 'After Party', etc.</p>
        </div>
      </header>

      <form onSubmit={addFunction} className="flex gap-4 p-6 bg-white rounded-3xl border border-slate-100 shadow-sm">
        <input 
          value={newFuncName}
          onChange={e => setNewFuncName(e.target.value)}
          className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20"
          placeholder="New function name (e.g. Mehndi, Lunch)..."
        />
        <button type="submit" className="px-6 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-all shadow-md">
          Add Function
        </button>
      </form>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {project.functions.map(f => (
          <div key={f.id} className={`p-6 rounded-3xl border transition-all ${f.isEnabled ? 'bg-white border-slate-100 shadow-sm' : 'bg-slate-50 border-slate-200 opacity-60'}`}>
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl ${f.isEnabled ? 'bg-indigo-50 text-indigo-600' : 'bg-slate-200 text-slate-400'}`}>
                  {f.id === 'fn-main' ? '🎯' : '🎉'}
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 truncate max-w-[120px]">{f.name}</h4>
                  <div className="text-xs text-slate-400">{f.isEnabled ? 'Active' : 'Disabled'}</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button 
                  onClick={() => toggleFunction(f.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${f.isEnabled ? 'bg-slate-100 text-slate-600 hover:bg-slate-200' : 'bg-indigo-600 text-white shadow-lg'}`}
                >
                  {f.isEnabled ? 'Disable' : 'Enable'}
                </button>
                {f.id !== 'fn-main' && (
                  <button onClick={() => deleteFunction(f.id)} className="text-slate-300 hover:text-rose-500 p-1.5 transition-colors">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                  </button>
                )}
              </div>
            </div>
            
            <div className="space-y-3 pt-4 border-t border-slate-50">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Function Actuals</span>
                <span className="font-bold text-slate-700">
                  {formatCurrency(project.expenses.filter(e => e.functionId === f.id).reduce((s, e) => s + e.actualCost, 0), project.currencyCode)}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Tasks</span>
                <span className="font-bold text-slate-700">
                  {project.tasks.filter(t => t.functionId === f.id && t.isCompleted).length} / {project.tasks.filter(t => t.functionId === f.id).length}
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FunctionSystem;
