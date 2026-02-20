
import React, { useState, useContext, useMemo } from 'react';
import { Project, TimelineEvent } from '../types';
import { AppContext } from '../App';

interface Props {
  project: Project;
}

const TimelineSystem: React.FC<Props> = ({ project }) => {
  const context = useContext(AppContext);
  const [showAdd, setShowAdd] = useState(false);
  const [newEvent, setNewEvent] = useState<Partial<TimelineEvent>>({
    time: '',
    title: '',
    description: '',
    functionId: 'fn-main'
  });

  const updateTimeline = (timeline: TimelineEvent[]) => {
    // Correct sorting logic: Ensure 24h format strings are sorted correctly
    const sorted = [...timeline].sort((a, b) => {
      const [ha, ma] = a.time.split(':').map(Number);
      const [hb, mb] = b.time.split(':').map(Number);
      return (ha * 60 + ma) - (hb * 60 + mb);
    });
    context?.saveProject({ ...project, timeline: sorted });
  };

  const addEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEvent.time || !newEvent.title) return;
    
    const ev: TimelineEvent = {
      ...newEvent as TimelineEvent,
      id: 'time-' + Math.random().toString(36).substr(2, 9)
    };
    updateTimeline([...project.timeline, ev]);
    setShowAdd(false);
    setNewEvent({ time: '', title: '', description: '', functionId: 'fn-main' });
  };

  const removeEvent = (id: string) => {
    updateTimeline(project.timeline.filter(e => e.id !== id));
  };

  const timelineSorted = useMemo(() => {
    return [...project.timeline].sort((a, b) => {
      const [ha, ma] = a.time.split(':').map(Number);
      const [hb, mb] = b.time.split(':').map(Number);
      return (ha * 60 + ma) - (hb * 60 + mb);
    });
  }, [project.timeline]);

  return (
    <div className="max-w-3xl mx-auto space-y-12">
      <div className="flex items-center justify-between">
        <h3 className="text-2xl font-bold text-slate-800">Event Schedule</h3>
        <button 
          onClick={() => setShowAdd(true)}
          className="bg-indigo-600 px-6 py-2.5 text-white font-bold rounded-xl shadow-lg hover:bg-indigo-700 transition-all flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4" /></svg>
          Add Milestone
        </button>
      </div>

      <div className="relative space-y-8 before:absolute before:inset-0 before:ml-5 before:h-full before:w-0.5 before:bg-slate-200 before:content-['']">
        {timelineSorted.length === 0 ? (
          <div className="pl-12 py-12 text-slate-400 italic">Timeline is empty. Add events like 'Guest Arrival' or 'Cake Cutting'.</div>
        ) : (
          timelineSorted.map((event) => (
            <div key={event.id} className="relative flex items-center gap-8 pl-5 group">
              <div className="absolute left-0 h-10 w-10 flex items-center justify-center rounded-full bg-white border-4 border-slate-50 ring-4 ring-slate-100 z-10">
                <div className="h-3 w-3 rounded-full bg-indigo-600"></div>
              </div>
              <div className="flex-1 bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between">
                  <div>
                    <div className="text-sm font-bold text-indigo-600 mb-1">{event.time}</div>
                    <h4 className="text-xl font-bold text-slate-800">{event.title}</h4>
                    <p className="text-slate-500 mt-2">{event.description}</p>
                    {event.functionId && (
                      <span className="inline-block mt-3 px-2 py-0.5 bg-slate-50 text-slate-400 text-[10px] font-bold uppercase rounded border border-slate-100">
                        {project.functions.find(f => f.id === event.functionId)?.name}
                      </span>
                    )}
                  </div>
                  <button onClick={() => removeEvent(event.id)} className="text-slate-200 hover:text-rose-500 transition-colors opacity-0 group-hover:opacity-100">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {showAdd && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden">
            <div className="p-6 border-b border-slate-100 bg-slate-50 flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-800">New Milestone</h2>
              <button onClick={() => setShowAdd(false)} className="text-slate-400 hover:text-slate-600">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
              </button>
            </div>
            <form onSubmit={addEvent} className="p-8 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Time</label>
                  <input type="time" required value={newEvent.time} onChange={e => setNewEvent({...newEvent, time: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl" />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Function</label>
                  <select value={newEvent.functionId} onChange={e => setNewEvent({...newEvent, functionId: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl">
                    {project.functions.filter(f => f.isEnabled).map(f => <option key={f.id} value={f.id}>{f.name}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Title</label>
                <input required value={newEvent.title} onChange={e => setNewEvent({...newEvent, title: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Description</label>
                <textarea value={newEvent.description} onChange={e => setNewEvent({...newEvent, description: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl" rows={3}></textarea>
              </div>
              <button type="submit" className="w-full py-4 bg-indigo-600 text-white font-bold rounded-xl shadow-lg hover:bg-indigo-700 transition-all">Add to Schedule</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TimelineSystem;
