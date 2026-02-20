
import React, { useState, useContext } from 'react';
import { Project, AssignmentSide } from '../types';
import { AppContext } from '../App';
import { ICONS, formatCurrency, SUPPORTED_CURRENCIES } from '../constants';
import { getTemplateForEvent } from '../templates';
import BudgetSystem from './BudgetSystem';
import GuestSystem from './GuestSystem';
import VendorSystem from './VendorSystem';
import ChecklistSystem from './ChecklistSystem';
import TimelineSystem from './TimelineSystem';
import FunctionSystem from './FunctionSystem';

interface Props {
  project: Project;
}

type Tab = 'overview' | 'budget' | 'functions' | 'vendors' | 'guests' | 'checklist' | 'timeline';

const ProjectPlanner: React.FC<Props> = ({ project }) => {
  const context = useContext(AppContext);
  const [activeTab, setActiveTab] = useState<Tab>('overview');

  const updateProject = (data: Partial<Project>) => {
    context?.saveProject({ ...project, ...data });
  };

  const applyTemplate = () => {
    if (window.confirm("This will overwrite your current expenses and checklist with the default template. Continue?")) {
      // Fix: Pass project.budgetGoal as the third argument to getTemplateForEvent to satisfy its signature in templates.ts
      const template = getTemplateForEvent(project.type, project.date, project.budgetGoal);
      updateProject({
        expenses: (template.expenses as any) || [],
        tasks: (template.tasks as any) || [],
        timeline: (template.timeline as any) || []
      });
    }
  };

  const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
    { id: 'overview', label: 'Overview', icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> },
    { id: 'functions', label: 'Functions', icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" /></svg> },
    { id: 'budget', label: 'Budget', icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> },
    { id: 'vendors', label: 'Vendors', icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg> },
    { id: 'guests', label: 'Guests', icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg> },
    { id: 'checklist', label: 'Checklist', icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" /></svg> },
    { id: 'timeline', label: 'Timeline', icon: <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg> },
  ];

  const totalSpent = project.expenses.reduce((sum, e) => sum + e.actualCost, 0);

  return (
    <div className="max-w-6xl mx-auto pb-20">
      <header className="mb-8">
        <button 
          onClick={() => context?.setActiveProjectId(null)}
          className="text-indigo-600 font-medium text-sm flex items-center gap-1 mb-4 hover:translate-x-1 transition-transform"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
          Back to Dashboard
        </button>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-3 mb-1">
              <span className="text-3xl">{(ICONS as any)[project.type]}</span>
              <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">{project.name}</h1>
            </div>
            <p className="text-slate-500 font-medium">{project.city} • {new Date(project.date).toLocaleDateString(undefined, { dateStyle: 'long' })}</p>
          </div>
          
          <div className="flex items-center gap-4 bg-white p-2 rounded-2xl border border-slate-100 shadow-sm">
            <div className="px-4 py-2 text-center border-r border-slate-100">
              <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Remaining</div>
              <div className={`text-lg font-bold ${project.budgetGoal - totalSpent < 0 ? 'text-rose-500' : 'text-emerald-600'}`}>
                {formatCurrency(project.budgetGoal - totalSpent, project.currencyCode)}
              </div>
            </div>
            <div className="px-4 py-2 text-center">
              <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Status</div>
              <div className="text-lg font-bold text-slate-700">
                {Math.round((totalSpent / project.budgetGoal) * 100)}%
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Tabs */}
      <nav className="flex items-center gap-1 bg-slate-100 p-1 rounded-2xl mb-8 overflow-x-auto no-scrollbar">
        {tabs.map(t => (
          <button
            key={t.id}
            onClick={() => setActiveTab(t.id)}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm transition-all whitespace-nowrap ${activeTab === t.id ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-500 hover:text-slate-800 hover:bg-slate-200/50'}`}
          >
            {t.icon}
            {t.label}
          </button>
        ))}
      </nav>

      {/* Dynamic View */}
      <div className="animate-in fade-in slide-in-from-bottom-2 duration-300">
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-xl font-bold text-slate-800">General Settings</h3>
                  <span className="px-3 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-bold uppercase rounded-full">Template Applied</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Event Name</label>
                    <input value={project.name} onChange={e => updateProject({ name: e.target.value })} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Location City</label>
                    <input value={project.city} onChange={e => updateProject({ city: e.target.value })} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Event Date</label>
                    <input type="date" value={project.date} onChange={e => updateProject({ date: e.target.value })} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Project Currency</label>
                    <select value={project.currencyCode} onChange={e => updateProject({ currencyCode: e.target.value })} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20">
                      {SUPPORTED_CURRENCIES.map(c => <option key={c.code} value={c.code}>{c.label}</option>)}
                    </select>
                  </div>
                  <div className="col-span-full">
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Base Budget Target</label>
                    <input type="number" value={project.budgetGoal} onChange={e => updateProject({ budgetGoal: Number(e.target.value) })} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20" />
                  </div>
                </div>
              </div>

              <div className="bg-indigo-900 p-8 rounded-3xl text-white flex flex-col md:flex-row items-center gap-8 shadow-xl shadow-indigo-200">
                <div className="flex-1">
                  <h3 className="text-2xl font-bold mb-2">Template Recovery</h3>
                  <p className="text-indigo-200 mb-4">Messed up your plan? You can re-apply the base professional template for {project.type} at any time.</p>
                  <button 
                    onClick={applyTemplate}
                    className="px-6 py-3 bg-white text-indigo-900 rounded-xl font-bold transition-all hover:bg-indigo-50"
                  >
                    Reset to {project.type} Template
                  </button>
                </div>
                <div className="w-32 h-32 bg-indigo-800/50 rounded-full flex items-center justify-center text-4xl">
                  🛠️
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
                <h3 className="text-xl font-bold mb-4 text-slate-800">Quick Stats</h3>
                <div className="space-y-4">
                  <div className="p-4 bg-slate-50 rounded-2xl">
                    <div className="text-sm text-slate-500">Total Tasks</div>
                    <div className="text-2xl font-bold text-slate-800">{project.tasks.length}</div>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-2xl">
                    <div className="text-sm text-slate-500">Guests RSVP'd</div>
                    <div className="text-2xl font-bold text-slate-800">
                      {project.guests.filter(g => g.rsvpStatus === 'Confirmed').length} / {project.guests.length}
                    </div>
                  </div>
                  <div className="p-4 bg-slate-50 rounded-2xl">
                    <div className="text-sm text-slate-500">Vendors Booked</div>
                    <div className="text-2xl font-bold text-slate-800">{project.vendors.length}</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'functions' && <FunctionSystem project={project} />}
        {activeTab === 'budget' && <BudgetSystem project={project} />}
        {activeTab === 'vendors' && <VendorSystem project={project} />}
        {activeTab === 'guests' && <GuestSystem project={project} />}
        {activeTab === 'checklist' && <ChecklistSystem project={project} />}
        {activeTab === 'timeline' && <TimelineSystem project={project} />}
      </div>
    </div>
  );
};

export default ProjectPlanner;
