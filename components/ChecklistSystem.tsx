
import React, { useState, useContext } from 'react';
import { Project, Task } from '../types';
import { AppContext } from '../App';

interface Props {
  project: Project;
}

const ChecklistSystem: React.FC<Props> = ({ project }) => {
  const context = useContext(AppContext);
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [activeFunctionFilter, setActiveFunctionFilter] = useState<string>('all');

  const updateTasks = (tasks: Task[]) => {
    context?.saveProject({ ...project, tasks });
  };

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;
    const task: Task = {
      id: 'tsk-' + Math.random().toString(36).substr(2, 9),
      title: newTaskTitle,
      isCompleted: false,
      functionId: activeFunctionFilter === 'all' ? undefined : activeFunctionFilter
    };
    updateTasks([...project.tasks, task]);
    setNewTaskTitle('');
  };

  const toggleTask = (id: string) => {
    updateTasks(project.tasks.map(t => t.id === id ? { ...t, isCompleted: !t.isCompleted } : t));
  };

  const deleteTask = (id: string) => {
    updateTasks(project.tasks.filter(t => t.id !== id));
  };

  const filteredTasks = activeFunctionFilter === 'all' 
    ? project.tasks 
    : project.tasks.filter(t => t.functionId === activeFunctionFilter);

  const completedCount = filteredTasks.filter(t => t.isCompleted).length;
  const progressPercent = filteredTasks.length > 0 ? (completedCount / filteredTasks.length) * 100 : 0;

  return (
    <div className="space-y-8">
      <div className="bg-indigo-600 p-8 rounded-3xl text-white shadow-xl shadow-indigo-200">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-bold mb-1">Planning Progress</h3>
            <p className="text-indigo-100">Keep track of every detail for your big day.</p>
          </div>
          <div className="text-right">
            <div className="text-4xl font-extrabold">{Math.round(progressPercent)}%</div>
            <div className="text-indigo-200 font-medium">{completedCount} of {filteredTasks.length} tasks done</div>
          </div>
        </div>
        <div className="w-full bg-indigo-900/30 h-3 rounded-full mt-6 overflow-hidden">
          <div className="bg-white h-full transition-all duration-500" style={{ width: `${progressPercent}%` }}></div>
        </div>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-2">
        <button 
          onClick={() => setActiveFunctionFilter('all')}
          className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${activeFunctionFilter === 'all' ? 'bg-indigo-600 text-white shadow-md' : 'bg-white text-slate-500 border border-slate-100'}`}
        >
          All Tasks
        </button>
        {project.functions.filter(f => f.isEnabled).map(f => (
          <button 
            key={f.id}
            onClick={() => setActiveFunctionFilter(f.id)}
            className={`px-4 py-2 rounded-xl text-sm font-bold transition-all whitespace-nowrap ${activeFunctionFilter === f.id ? 'bg-indigo-600 text-white shadow-md' : 'bg-white text-slate-500 border border-slate-100'}`}
          >
            {f.name}
          </button>
        ))}
      </div>

      <div className="max-w-3xl mx-auto space-y-4">
        <form onSubmit={addTask} className="relative group">
          <input 
            value={newTaskTitle}
            onChange={e => setNewTaskTitle(e.target.value)}
            className="w-full px-6 py-5 bg-white border border-slate-200 rounded-2xl shadow-sm focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all text-lg font-medium pr-32"
            placeholder="Add a new task..."
          />
          <button type="submit" className="absolute right-3 top-3 bottom-3 px-6 bg-indigo-600 text-white font-bold rounded-xl shadow-lg hover:bg-indigo-700 transition-all">
            Add Task
          </button>
        </form>

        <div className="bg-white rounded-3xl border border-slate-100 shadow-sm divide-y divide-slate-50">
          {filteredTasks.length === 0 ? (
            <div className="p-12 text-center text-slate-400 italic">No tasks found for this view</div>
          ) : (
            filteredTasks.map(t => (
              <div key={t.id} className="p-5 flex items-center gap-4 group transition-colors hover:bg-slate-50/50">
                <button 
                  onClick={() => toggleTask(t.id)}
                  className={`w-7 h-7 rounded-full border-2 flex items-center justify-center transition-all ${t.isCompleted ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-slate-200 text-transparent hover:border-indigo-300'}`}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M5 13l4 4L19 7" /></svg>
                </button>
                <div className="flex-1">
                  <div className={`text-lg font-medium transition-all ${t.isCompleted ? 'text-slate-400 line-through' : 'text-slate-800'}`}>{t.title}</div>
                  {t.functionId && (
                    <div className="text-[10px] text-indigo-500 font-bold uppercase mt-0.5">
                      {project.functions.find(f => f.id === t.functionId)?.name}
                    </div>
                  )}
                </div>
                <button onClick={() => deleteTask(t.id)} className="opacity-0 group-hover:opacity-100 text-slate-300 hover:text-rose-500 transition-all p-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default ChecklistSystem;
