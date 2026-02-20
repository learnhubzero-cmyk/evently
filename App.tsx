
import React, { useState, useEffect, createContext, useCallback } from 'react';
import { User, Project } from './types';
import AuthPage from './components/AuthPage';
import Dashboard from './components/Dashboard';
import Sidebar from './components/Sidebar';
import ProjectPlanner from './components/ProjectPlanner';
import LandingPage from './components/LandingPage';

interface AppContextType {
  user: User | null;
  projects: Project[];
  activeProjectId: string | null;
  currentView: 'landing' | 'login' | 'signup' | 'app';
  setUser: (user: User | null) => void;
  setProjects: React.Dispatch<React.SetStateAction<Project[]>>;
  setActiveProjectId: (id: string | null) => void;
  setCurrentView: (view: 'landing' | 'login' | 'signup' | 'app') => void;
  saveProject: (project: Project) => void;
  deleteProject: (id: string) => void;
}

export const AppContext = createContext<AppContextType | undefined>(undefined);

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [currentView, setCurrentView] = useState<'landing' | 'login' | 'signup' | 'app'>('landing');

  // Load persistence
  useEffect(() => {
    const savedUser = localStorage.getItem('evently_user');
    const savedProjects = localStorage.getItem('evently_projects');
    
    if (savedUser) {
      try {
        const parsedUser = JSON.parse(savedUser);
        setUser(parsedUser);
        setCurrentView('app');
      } catch (e) { console.error("Malformed user data"); }
    }
    if (savedProjects) {
      try {
        setProjects(JSON.parse(savedProjects));
      } catch (e) { console.error("Malformed project data"); }
    }
  }, []);

  // Save Persistence (User)
  useEffect(() => {
    if (user) {
      localStorage.setItem('evently_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('evently_user');
    }
  }, [user]);

  // Atomic Project Save to prevent race conditions
  const saveProject = useCallback((updated: Project) => {
    setProjects(prev => {
      const exists = prev.find(p => p.id === updated.id);
      let nextProjects;
      if (exists) {
        nextProjects = prev.map(p => p.id === updated.id ? { ...updated, updatedAt: Date.now() } : p);
      } else {
        nextProjects = [...prev, { ...updated, updatedAt: Date.now() }];
      }
      localStorage.setItem('evently_projects', JSON.stringify(nextProjects));
      return nextProjects;
    });
  }, []);

  const deleteProject = useCallback((id: string) => {
    setProjects(prev => {
      const nextProjects = prev.filter(p => p.id !== id);
      localStorage.setItem('evently_projects', JSON.stringify(nextProjects));
      return nextProjects;
    });
    if (activeProjectId === id) setActiveProjectId(null);
  }, [activeProjectId]);

  const activeProject = projects.find(p => p.id === activeProjectId);

  const contextValue: AppContextType = {
    user,
    projects,
    activeProjectId,
    currentView,
    setUser,
    setProjects,
    setActiveProjectId,
    setCurrentView,
    saveProject,
    deleteProject
  };

  return (
    <AppContext.Provider value={contextValue}>
      {currentView === 'landing' && <LandingPage />}
      
      {(currentView === 'login' || currentView === 'signup') && (
        <AuthPage mode={currentView} />
      )}

      {currentView === 'app' && user && (
        <div className="flex h-screen bg-slate-50 overflow-hidden">
          <Sidebar />
          <main className="flex-1 overflow-y-auto p-6 md:p-10">
            {activeProjectId && activeProject ? (
              <ProjectPlanner project={activeProject} />
            ) : (
              <Dashboard />
            )}
          </main>
        </div>
      )}
    </AppContext.Provider>
  );
};

export default App;
