
import React, { useContext } from 'react';
import { AppContext } from '../App';
import { ICONS } from '../constants';

const Sidebar: React.FC = () => {
  const context = useContext(AppContext);
  if (!context) return null;
  const { user, projects, activeProjectId, setActiveProjectId, setUser, setCurrentView } = context;

  const handleSignOut = () => {
    setUser(null);
    setCurrentView('landing');
  };

  return (
    <div className="w-64 bg-white border-r border-slate-200 flex flex-col h-full hidden md:flex">
      <div className="p-6 border-b border-slate-100 flex items-center gap-3">
        <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">E</div>
        <h1 className="text-xl font-bold text-slate-800 tracking-tight">Evently</h1>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-1 no-scrollbar">
        <button 
          onClick={() => setActiveProjectId(null)}
          className={`w-full text-left px-4 py-3 rounded-xl transition-all flex items-center gap-3 ${!activeProjectId ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-slate-600 hover:bg-slate-50'}`}
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>
          Dashboard
        </button>

        <div className="pt-6 pb-2 px-4 uppercase text-xs font-semibold text-slate-400 tracking-wider">My Projects</div>
        {projects.length === 0 ? (
          <div className="px-4 py-3 text-sm text-slate-400 italic">No projects yet</div>
        ) : (
          projects.map(p => (
            <button 
              key={p.id}
              onClick={() => setActiveProjectId(p.id)}
              className={`w-full text-left px-4 py-3 rounded-xl transition-all flex items-center justify-between gap-3 ${activeProjectId === p.id ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-slate-600 hover:bg-slate-50'}`}
            >
              <div className="flex items-center gap-3 truncate">
                <span className="text-lg">{(ICONS as any)[p.type]}</span>
                <span className="truncate">{p.name}</span>
              </div>
            </button>
          ))
        )}
      </div>

      <div className="p-4 border-t border-slate-100">
        <div className="flex items-center gap-3 mb-4 px-4">
          <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-500 font-semibold uppercase">
            {user?.name.charAt(0)}
          </div>
          <div className="flex-1 truncate">
            <div className="text-sm font-medium text-slate-800 truncate">{user?.name}</div>
            <div className="text-xs text-slate-400 truncate">{user?.email}</div>
          </div>
        </div>
        <button 
          onClick={handleSignOut}
          className="w-full text-left px-4 py-2 text-sm text-rose-600 hover:bg-rose-50 rounded-lg transition-all flex items-center gap-3"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
          Sign Out
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
