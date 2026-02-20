
import React, { useState, useContext } from 'react';
import { Project, Guest } from '../types';
import { AppContext } from '../App';

interface Props {
  project: Project;
}

const GuestSystem: React.FC<Props> = ({ project }) => {
  const context = useContext(AppContext);
  const [selectedGuests, setSelectedGuests] = useState<Set<string>>(new Set());
  const [newGuest, setNewGuest] = useState<Partial<Guest>>({
    name: '',
    side: 'Other',
    rsvpStatus: 'Pending',
    functions: []
  });

  const updateGuests = (guests: Guest[]) => {
    context?.saveProject({ ...project, guests });
    setSelectedGuests(new Set());
  };

  const addGuest = (e: React.FormEvent) => {
    e.preventDefault();
    const guest: Guest = {
      ...newGuest as Guest,
      id: 'gst-' + Math.random().toString(36).substr(2, 9)
    };
    updateGuests([...project.guests, guest]);
    setNewGuest({ name: '', side: 'Other', rsvpStatus: 'Pending', functions: [] });
  };

  const setRSVP = (id: string, status: Guest['rsvpStatus']) => {
    updateGuests(project.guests.map(g => g.id === id ? { ...g, rsvpStatus: status } : g));
  };

  const removeGuest = (id: string) => {
    updateGuests(project.guests.filter(g => g.id !== id));
  };

  const batchDelete = () => {
    if (window.confirm(`Delete ${selectedGuests.size} selected guests?`)) {
      updateGuests(project.guests.filter(g => !selectedGuests.has(g.id)));
    }
  };

  const toggleSelect = (id: string) => {
    const next = new Set(selectedGuests);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setSelectedGuests(next);
  };

  const selectAll = () => {
    if (selectedGuests.size === project.guests.length) setSelectedGuests(new Set());
    else setSelectedGuests(new Set(project.guests.map(g => g.id)));
  };

  const counts = {
    total: project.guests.length,
    confirmed: project.guests.filter(g => g.rsvpStatus === 'Confirmed').length,
    pending: project.guests.filter(g => g.rsvpStatus === 'Pending').length,
    declined: project.guests.filter(g => g.rsvpStatus === 'Declined').length,
  };

  return (
    <div className="space-y-8">
      {/* RSVP Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm text-center">
          <div className="text-[10px] uppercase font-bold text-slate-400 tracking-widest mb-1">Total Invited</div>
          <div className="text-3xl font-extrabold text-slate-800">{counts.total}</div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm text-center">
          <div className="text-[10px] uppercase font-bold text-emerald-400 tracking-widest mb-1">Confirmed</div>
          <div className="text-3xl font-extrabold text-emerald-600">{counts.confirmed}</div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm text-center">
          <div className="text-[10px] uppercase font-bold text-amber-400 tracking-widest mb-1">Pending</div>
          <div className="text-3xl font-extrabold text-amber-600">{counts.pending}</div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm text-center">
          <div className="text-[10px] uppercase font-bold text-rose-400 tracking-widest mb-1">Declined</div>
          <div className="text-3xl font-extrabold text-rose-600">{counts.declined}</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-1">
          <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm sticky top-10">
            <h3 className="text-xl font-bold text-slate-800 mb-6">Add Guest</h3>
            <form onSubmit={addGuest} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Guest Name</label>
                <input required value={newGuest.name} onChange={e => setNewGuest({...newGuest, name: e.target.value})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500/20" />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-2">Guest Group</label>
                <select value={newGuest.side} onChange={e => setNewGuest({...newGuest, side: e.target.value as any})} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl">
                  <option value="Bride">Bride Side</option>
                  <option value="Groom">Groom Side</option>
                  <option value="VIP">VIP / Family</option>
                  <option value="Other">Friends / Other</option>
                </select>
              </div>
              <button type="submit" className="w-full py-4 bg-indigo-600 text-white font-bold rounded-xl shadow-lg hover:bg-indigo-700 transition-all mt-4">
                + Add to List
              </button>
            </form>
          </div>
        </div>

        <div className="lg:col-span-3">
          <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
            <div className="p-6 border-b border-slate-50 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <input type="checkbox" checked={selectedGuests.size === project.guests.length && project.guests.length > 0} onChange={selectAll} className="w-4 h-4 text-indigo-600 rounded" />
                <h3 className="text-xl font-bold text-slate-800">Guest Directory</h3>
              </div>
              {selectedGuests.size > 0 && (
                <button onClick={batchDelete} className="px-4 py-2 bg-rose-50 text-rose-600 text-xs font-bold rounded-lg hover:bg-rose-100 transition-colors">
                  Delete {selectedGuests.size} Selected
                </button>
              )}
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-slate-50/50 text-slate-500 uppercase text-[10px] font-bold tracking-widest">
                  <tr>
                    <th className="px-6 py-4 w-10"></th>
                    <th className="px-6 py-4">Name</th>
                    <th className="px-6 py-4">Group</th>
                    <th className="px-6 py-4">RSVP Status</th>
                    <th className="px-6 py-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {project.guests.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-6 py-12 text-center text-slate-400 italic">No guests invited yet</td>
                    </tr>
                  ) : (
                    project.guests.map(g => (
                      <tr key={g.id} className={`hover:bg-slate-50/50 transition-colors ${selectedGuests.has(g.id) ? 'bg-indigo-50/30' : ''}`}>
                        <td className="px-6 py-4">
                           <input type="checkbox" checked={selectedGuests.has(g.id)} onChange={() => toggleSelect(g.id)} className="w-4 h-4 text-indigo-600 rounded" />
                        </td>
                        <td className="px-6 py-4 font-semibold text-slate-800">{g.name}</td>
                        <td className="px-6 py-4">
                          <span className={`px-2 py-1 rounded-lg text-[10px] font-bold uppercase ${g.side === 'Bride' ? 'bg-rose-50 text-rose-500' : g.side === 'Groom' ? 'bg-blue-50 text-blue-500' : g.side === 'VIP' ? 'bg-amber-50 text-amber-500' : 'bg-slate-100 text-slate-500'}`}>
                            {g.side}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <button onClick={() => setRSVP(g.id, 'Confirmed')} className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${g.rsvpStatus === 'Confirmed' ? 'bg-emerald-500 text-white shadow-md' : 'bg-slate-100 text-slate-400 hover:bg-slate-200'}`}>
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                            </button>
                            <button onClick={() => setRSVP(g.id, 'Pending')} className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${g.rsvpStatus === 'Pending' ? 'bg-amber-500 text-white shadow-md' : 'bg-slate-100 text-slate-400 hover:bg-slate-200'}`}>
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                            </button>
                            <button onClick={() => setRSVP(g.id, 'Declined')} className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${g.rsvpStatus === 'Declined' ? 'bg-rose-500 text-white shadow-md' : 'bg-slate-100 text-slate-400 hover:bg-slate-200'}`}>
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M6 18L18 6M6 6l12 12" /></svg>
                            </button>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-right">
                          <button onClick={() => removeGuest(g.id)} className="text-slate-300 hover:text-rose-500 transition-colors">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GuestSystem;
