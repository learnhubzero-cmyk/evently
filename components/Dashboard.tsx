
import React, { useContext, useState } from 'react';
import { AppContext } from '../App';
import { EVENT_TYPES, ICONS, SUPPORTED_CURRENCIES, formatCurrency } from '../constants';
import { Project, EventType } from '../types';
import { getTemplateForEvent } from '../templates';

const Dashboard: React.FC = () => {
  const context = useContext(AppContext);
  if (!context) return null;
  const { projects, saveProject, setActiveProjectId, deleteProject, user } = context;

  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newProject, setNewProject] = useState({
    name: '',
    type: 'Wedding' as EventType,
    city: '',
    date: '',
    budgetGoal: 0,
    guestCount: 0,
    currencyCode: 'INR'
  });

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const id = 'proj-' + Math.random().toString(36).substr(2, 9);
    
    // Pass budget goal to template engine for smart allocation
    const templateData = getTemplateForEvent(newProject.type, newProject.date, newProject.budgetGoal);

    const proj: Project = {
      ...newProject,
      id,
      userId: user?.email || '',
      perPlateCost: templateData.perPlateCost || 0,
      isSideSplitEnabled: newProject.type === 'Wedding',
      isManualCateringOverride: false, // Default to auto-sync
      functions: templateData.functions || [],
      expenses: (templateData.expenses as any) || [],
      vendors: templateData.vendors || [],
      guests: templateData.guests || [],
      tasks: (templateData.tasks as any) || [],
      timeline: (templateData.timeline as any) || [],
      updatedAt: Date.now()
    };
    saveProject(proj);
    setShowCreateModal(false);
    setActiveProjectId(id);
  };

  return (
    <div className="max-w-6xl mx-auto">
      <header className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Welcome back, {user?.name.split(' ')[0]}!</h1>
          <p className="text-slate-500 mt-1">Manage your events and budgets with ease.</p>
        </div>
        <button 
          onClick={() => setShowCreateModal(true)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl font-semibold transition-all shadow-lg shadow-indigo-200 flex items-center justify-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
          Create New Project
        </button>
      </header>

      {projects.length === 0 ? (
        <div className="bg-white border-2 border-dashed border-slate-200 rounded-3xl p-16 text-center">
          <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center mx-auto mb-6 text-3xl">🚀</div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Ready to plan something amazing?</h2>
          <p className="text-slate-500 max-w-sm mx-auto mb-8">Start your first project to unlock budgeting, guest tracking, and vendor management.</p>
          <button 
            onClick={() => setShowCreateModal(true)}
            className="text-indigo-600 font-semibold hover:underline"
          >
            Create your first event &rarr;
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map(p => (
            <div key={p.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow group overflow-hidden flex flex-col">
              <div className="p-6 flex-1">
                <div className="flex items-start justify-between mb-4">
                  <div className="text-4xl">{(ICONS as any)[p.type]}</div>
                  <button onClick={(e) => { e.stopPropagation(); deleteProject(p.id); }} className="text-slate-300 hover:text-rose-500 transition-colors p-1">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                  </button>
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-1 truncate">{p.name}</h3>
                <div className="flex items-center gap-2 text-sm text-slate-500 mb-4">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                  {p.city} • {new Date(p.date).toLocaleDateString()}
                </div>
                
                <div className="flex items-center gap-6 mt-4 pt-4 border-t border-slate-50">
                  <div>
                    <div className="text-xs text-slate-400 uppercase font-bold tracking-tighter">Budget</div>
                    <div className="text-lg font-bold text-slate-700">{formatCurrency(p.budgetGoal, p.currencyCode)}</div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 uppercase font-bold tracking-tighter">Guests</div>
                    <div className="text-lg font-bold text-slate-700">{p.guestCount}</div>
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setActiveProjectId(p.id)}
                className="w-full py-4 bg-slate-50 group-hover:bg-indigo-600 group-hover:text-white transition-colors text-slate-600 font-semibold text-sm uppercase tracking-widest"
              >
                Manage Planner
              </button>
            </div>
          ))}
        </div>
      )}

      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl w-full max-w-xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="p-8 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
              <div>
                <h2 className="text-2xl font-bold text-slate-800">New Event Project</h2>
                <p className="text-xs text-indigo-600 font-medium">✨ Predictive budget allocation will be applied</p>
              </div>
              <button onClick={() => setShowCreateModal(false)} className="text-slate-400 hover:text-slate-600 transition-colors">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            <form onSubmit={handleCreate} className="p-8 grid grid-cols-2 gap-6 max-h-[80vh] overflow-y-auto no-scrollbar">
              <div className="col-span-2">
                <label className="block text-sm font-semibold text-slate-700 mb-2">Event Name</label>
                <input required placeholder="e.g. Sarah & Mark's Grand Wedding" value={newProject.name} onChange={e => setNewProject({...newProject, name: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all" />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Event Type</label>
                <select value={newProject.type} onChange={e => setNewProject({...newProject, type: e.target.value as EventType})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl">
                  {EVENT_TYPES.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Base Currency</label>
                <select value={newProject.currencyCode} onChange={e => setNewProject({...newProject, currencyCode: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl">
                  {SUPPORTED_CURRENCIES.map(c => <option key={c.code} value={c.code}>{c.label}</option>)}
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Date</label>
                <input type="date" required value={newProject.date} onChange={e => setNewProject({...newProject, date: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl" />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">City</label>
                <input required value={newProject.city} onChange={e => setNewProject({...newProject, city: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl" />
              </div>

              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Estimated Guests</label>
                <input type="number" value={newProject.guestCount} onChange={e => setNewProject({...newProject, guestCount: Number(e.target.value)})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl" />
              </div>

              <div className="col-span-2">
                <label className="block text-sm font-semibold text-slate-700 mb-2">Overall Budget Target</label>
                <input type="number" required value={newProject.budgetGoal} onChange={e => setNewProject({...newProject, budgetGoal: Number(e.target.value)})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl" />
              </div>

              <div className="col-span-2 pt-4">
                <button type="submit" className="w-full py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-indigo-100">
                  Create Project & Start Planning
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
