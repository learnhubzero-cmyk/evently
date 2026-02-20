
import React, { useContext } from 'react';
import { AppContext } from '../App';

const LandingPage: React.FC = () => {
  const context = useContext(AppContext);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-indigo-200">E</div>
            <span className="text-xl font-bold text-slate-900 tracking-tight">Evently</span>
          </div>
          
          <div className="hidden md:flex items-center gap-10">
            <button onClick={() => scrollToSection('features')} className="text-sm font-semibold text-slate-600 hover:text-indigo-600 transition-colors">Features</button>
            <button onClick={() => scrollToSection('how-it-works')} className="text-sm font-semibold text-slate-600 hover:text-indigo-600 transition-colors">How it Works</button>
            <button onClick={() => scrollToSection('faq')} className="text-sm font-semibold text-slate-600 hover:text-indigo-600 transition-colors">FAQ</button>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={() => context?.setCurrentView('login')}
              className="text-sm font-bold text-slate-700 hover:text-indigo-600 transition-colors px-4 py-2"
            >
              Log in
            </button>
            <button 
              onClick={() => context?.setCurrentView('signup')}
              className="bg-indigo-600 text-white text-sm font-bold px-6 py-3 rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200"
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-44 pb-32 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 text-indigo-600 text-xs font-bold uppercase tracking-widest mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            ✨ Professional Event OS
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 tracking-tighter leading-tight mb-8 animate-in fade-in slide-in-from-bottom-6 duration-700">
            Event Planning, Simplified.<br/>
            <span className="text-indigo-600">Budgeting, Perfected.</span>
          </h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto mb-12 animate-in fade-in slide-in-from-bottom-8 duration-1000">
            The only universal event manager with smart templates, guest tracking, and advanced budget splitting for weddings, corporate meetings, and life's big moments.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-10 duration-1000">
            <button 
              onClick={() => context?.setCurrentView('signup')}
              className="w-full sm:w-auto px-10 py-5 bg-indigo-600 text-white text-lg font-bold rounded-2xl hover:bg-indigo-700 transition-all shadow-2xl shadow-indigo-200 hover:-translate-y-1"
            >
              Start Planning for Free
            </button>
            <button 
              onClick={() => scrollToSection('features')}
              className="w-full sm:w-auto px-10 py-5 bg-white text-slate-700 text-lg font-bold rounded-2xl border border-slate-200 hover:bg-slate-50 transition-all"
            >
              See how it works
            </button>
          </div>

          <div className="mt-24 relative max-w-5xl mx-auto">
            <div className="absolute inset-0 bg-indigo-600/10 blur-[120px] rounded-full scale-110"></div>
            <div className="relative bg-white border border-slate-200 rounded-[2.5rem] shadow-[0_32px_64px_-16px_rgba(79,70,229,0.15)] overflow-hidden p-2">
              <div className="bg-slate-50 rounded-[2rem] aspect-[16/10] flex overflow-hidden border border-slate-100 shadow-inner">
                <div className="w-64 bg-white border-r border-slate-100 p-6 hidden md:flex flex-col gap-8">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xs shadow-sm">E</div>
                    <div className="h-4 w-20 bg-slate-100 rounded"></div>
                  </div>
                  <div className="space-y-4">
                    <div className="h-9 w-full bg-indigo-50 rounded-xl flex items-center px-3 gap-3">
                      <div className="w-4 h-4 bg-indigo-400 rounded-sm"></div>
                      <div className="h-2 w-16 bg-indigo-300 rounded"></div>
                    </div>
                    <div className="h-9 w-full bg-transparent rounded-xl flex items-center px-3 gap-3">
                      <div className="w-4 h-4 bg-slate-200 rounded-sm"></div>
                      <div className="h-2 w-20 bg-slate-200 rounded"></div>
                    </div>
                  </div>
                </div>
                <div className="flex-1 p-8 text-left bg-slate-50 overflow-hidden">
                  <div className="flex justify-between items-center mb-8">
                    <div>
                      <h4 className="text-2xl font-black text-slate-900 tracking-tight">Sarah & Mark's Wedding</h4>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">October 24, 2025 • Udaipur, India</p>
                    </div>
                    <div className="px-5 py-2.5 bg-indigo-600 text-white text-xs font-black rounded-xl shadow-lg shadow-indigo-100">MANAGE PLANNER</div>
                  </div>
                  <div className="grid grid-cols-4 gap-4 mb-8">
                    <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
                      <div className="text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Total Budget</div>
                      <div className="text-lg font-black text-slate-900">$45,000</div>
                    </div>
                    <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100">
                      <div className="text-[9px] font-bold text-emerald-500 uppercase tracking-widest mb-1.5">Spent So Far</div>
                      <div className="text-lg font-black text-emerald-600">$22,400</div>
                    </div>
                  </div>
                  <div className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden">
                    <div className="px-6 py-4 border-b border-slate-50 flex justify-between items-center bg-white/50">
                      <span className="text-sm font-black text-slate-800 tracking-tight">Recent Expenses</span>
                    </div>
                    <div className="divide-y divide-slate-50">
                      <div className="px-6 py-4 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-lg bg-indigo-50 flex items-center justify-center text-xs">🏛️</div>
                          <div className="text-xs font-bold text-slate-800">Palace Ballroom Deposit</div>
                        </div>
                        <div className="text-right text-xs font-black text-slate-900">$8,500</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-32 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-black text-slate-900 tracking-tight mb-4">Powerful Features for Seamless Events</h2>
            <p className="text-lg text-slate-500 max-w-2xl mx-auto">Everything you need to plan with precision.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all hover:-translate-y-1 group">
              <div className="w-12 h-12 bg-indigo-100 rounded-2xl flex items-center justify-center text-xl mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-colors">💰</div>
              <h3 className="text-lg font-bold text-slate-900 mb-3">Predictive Budgeting</h3>
              <p className="text-sm text-slate-500 leading-relaxed">Smart allocation weights based on your event type.</p>
            </div>
            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all hover:-translate-y-1 group">
              <div className="w-12 h-12 bg-emerald-100 rounded-2xl flex items-center justify-center text-xl mb-6 group-hover:bg-emerald-600 group-hover:text-white transition-colors">⚖️</div>
              <h3 className="text-lg font-bold text-slate-900 mb-3">Side-Split Management</h3>
              <p className="text-sm text-slate-500 leading-relaxed">Track individual and shared contributions with ease.</p>
            </div>
            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all hover:-translate-y-1 group">
              <div className="w-12 h-12 bg-amber-100 rounded-2xl flex items-center justify-center text-xl mb-6 group-hover:bg-amber-600 group-hover:text-white transition-colors">🤝</div>
              <h3 className="text-lg font-bold text-slate-900 mb-3">RSVP Budget Sync</h3>
              <p className="text-sm text-slate-500 leading-relaxed">Catering costs update automatically as guests confirm.</p>
            </div>
            <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-xl transition-all hover:-translate-y-1 group">
              <div className="w-12 h-12 bg-rose-100 rounded-2xl flex items-center justify-center text-xl mb-6 group-hover:bg-rose-600 group-hover:text-white transition-colors">📑</div>
              <h3 className="text-lg font-bold text-slate-900 mb-3">Multi-Function Logic</h3>
              <p className="text-sm text-slate-500 leading-relaxed">Manage Engagement, Wedding, and Reception under one roof.</p>
            </div>
          </div>
        </div>
      </section>

      {/* RE-IMAGINED: How It Works Section */}
      <section id="how-it-works" className="py-40 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            
            {/* Left Column: The Roadmap Track */}
            <div className="lg:col-span-5 relative">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-50 text-indigo-600 text-[10px] font-black uppercase tracking-widest mb-6">
                Process
              </div>
              <h2 className="text-5xl font-black text-slate-900 tracking-tighter leading-tight mb-12">The Roadmap to a<br/><span className="text-indigo-600">Perfect Celebration.</span></h2>
              
              <div className="relative space-y-16">
                {/* Connecting Line */}
                <div className="absolute left-[23px] top-4 bottom-4 w-px bg-slate-100"></div>

                {/* Step 1 */}
                <div className="relative flex gap-8 group">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-white border-2 border-indigo-600 text-indigo-600 font-black flex items-center justify-center text-xl z-10 transition-all group-hover:bg-indigo-600 group-hover:text-white shadow-lg shadow-indigo-100">1</div>
                  <div>
                    <h4 className="text-2xl font-black text-slate-900 mb-3 tracking-tight">Select Event Blueprint</h4>
                    <p className="text-slate-500 leading-relaxed text-lg">Pick from our pre-weighted templates for Weddings, Conferences, or Birthdays. We instantly generate a professional starting roadmap.</p>
                  </div>
                </div>

                {/* Step 2 */}
                <div className="relative flex gap-8 group">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-white border-2 border-slate-200 text-slate-400 font-black flex items-center justify-center text-xl z-10 transition-all group-hover:border-indigo-600 group-hover:text-indigo-600 shadow-sm">2</div>
                  <div>
                    <h4 className="text-2xl font-black text-slate-900 mb-3 tracking-tight">Review & Calibrate</h4>
                    <p className="text-slate-500 leading-relaxed text-lg">Adjust your predictive budget and tasks. Enable "Side-Splitting" if you're managing costs with a partner or stakeholder.</p>
                  </div>
                </div>

                {/* Step 3 */}
                <div className="relative flex gap-8 group">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-white border-2 border-slate-200 text-slate-400 font-black flex items-center justify-center text-xl z-10 transition-all group-hover:border-indigo-600 group-hover:text-indigo-600 shadow-sm">3</div>
                  <div>
                    <h4 className="text-2xl font-black text-slate-900 mb-3 tracking-tight">Execute & Celebrate</h4>
                    <p className="text-slate-500 leading-relaxed text-lg">Track RSVPs, manage vendor payments, and follow your live timeline down to the minute. You stay organized, they enjoy the party.</p>
                  </div>
                </div>
              </div>

              <div className="mt-16">
                <button 
                  onClick={() => context?.setCurrentView('signup')}
                  className="px-8 py-4 bg-slate-900 text-white font-bold rounded-2xl hover:bg-indigo-600 transition-all shadow-xl shadow-slate-200 flex items-center gap-2 group"
                >
                  Get started now
                  <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                </button>
              </div>
            </div>

            {/* Right Column: High-Fidelity UI Stack */}
            <div className="lg:col-span-7 relative h-[650px] flex items-center justify-center">
              {/* Product Spotlight Background */}
              <div className="absolute inset-0 bg-slate-50/50 rounded-[4rem] border border-slate-100 overflow-hidden">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-600/5 blur-[120px] rounded-full"></div>
                <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#4f46e5 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>
              </div>

              {/* Checklist Component Mockup (Floating Top) */}
              <div className="absolute top-10 left-10 w-80 bg-white rounded-3xl shadow-[0_24px_48px_-12px_rgba(0,0,0,0.12)] border border-slate-100 p-6 z-30 transition-all hover:-translate-y-1 hover:shadow-2xl">
                <div className="flex items-center justify-between mb-6">
                  <h5 className="text-xs font-black text-slate-900 uppercase tracking-widest">Smart Checklist</h5>
                  <div className="flex -space-x-2">
                    <div className="w-6 h-6 rounded-full border-2 border-white bg-indigo-100 flex items-center justify-center text-[8px] font-bold text-indigo-600">SM</div>
                    <div className="w-6 h-6 rounded-full border-2 border-white bg-emerald-100 flex items-center justify-center text-[8px] font-bold text-emerald-600">MK</div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded bg-emerald-500 flex items-center justify-center text-white"><svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="4" d="M5 13l4 4L19 7" /></svg></div>
                    <div>
                      <div className="text-sm font-bold text-slate-800">Book Venue Deposit</div>
                      <div className="text-[10px] text-slate-400 mt-0.5">Assigned to: Mark • Due in 2 days</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded border-2 border-slate-200"></div>
                    <div>
                      <div className="text-sm font-bold text-slate-800">Finalize Guest List</div>
                      <div className="text-[10px] text-indigo-600 font-bold uppercase mt-0.5">85% Complete</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Split Budget Component Mockup (Floating Center) */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[340px] bg-indigo-600 rounded-[2rem] shadow-[0_40px_80px_-15px_rgba(79,70,229,0.3)] border border-indigo-500 p-8 text-white z-40 transition-all hover:scale-[1.02]">
                <div className="flex items-center gap-2 mb-6">
                  <span className="text-lg">⚖️</span>
                  <span className="text-[10px] font-black opacity-60 uppercase tracking-widest">Side-Split Overview</span>
                </div>
                <div className="grid grid-cols-2 gap-8 mb-8">
                  <div>
                    <div className="text-xs font-medium opacity-60 mb-1">Bride Side</div>
                    <div className="text-3xl font-black tracking-tighter">$14,200</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs font-medium opacity-60 mb-1">Groom Side</div>
                    <div className="text-3xl font-black tracking-tighter">$9,850</div>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-[10px] font-bold">
                    <span className="opacity-60 uppercase tracking-widest">Utilization</span>
                    <span>58%</span>
                  </div>
                  <div className="h-2 w-full bg-white/10 rounded-full overflow-hidden">
                    <div className="h-full bg-white w-3/5 rounded-full"></div>
                  </div>
                </div>
                <div className="mt-8 flex items-center justify-between">
                  <div className="text-[10px] font-black uppercase tracking-widest opacity-60">Status</div>
                  <div className="px-3 py-1 bg-emerald-400 text-emerald-900 rounded-lg text-[10px] font-black uppercase tracking-widest">ON TRACK</div>
                </div>
              </div>

              {/* RSVP Component Mockup (Floating Bottom) */}
              <div className="absolute bottom-12 right-10 w-72 bg-white rounded-3xl shadow-[0_32px_64px_-16px_rgba(0,0,0,0.12)] border border-slate-100 p-6 z-30 transition-all hover:-translate-y-1">
                <div className="flex items-center gap-4">
                  <div className="relative w-16 h-16">
                    <svg className="w-full h-full -rotate-90" viewBox="0 0 36 36">
                      <path className="text-slate-100" strokeDasharray="100, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" />
                      <path className="text-indigo-600" strokeDasharray="75, 100" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center text-[10px] font-black text-slate-800">75%</div>
                  </div>
                  <div>
                    <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Live RSVP Sync</h5>
                    <div className="text-xl font-black text-slate-900 tracking-tight">142 Attending</div>
                    <div className="text-[10px] text-emerald-500 font-bold mt-1">+$240 Catering Alert</div>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section (Mock) */}
      <section id="faq" className="py-32 bg-slate-50">
        <div className="max-w-3xl mx-auto px-6">
           <h2 className="text-3xl font-black text-center text-slate-900 mb-12 tracking-tight">Got Questions?</h2>
           <div className="space-y-4">
              <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                 <h4 className="font-bold text-slate-800 mb-2">Is Evently free to use?</h4>
                 <p className="text-sm text-slate-500">Yes, the basic planner is free forever. We offer premium features for professional planners who manage multiple large-scale events.</p>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                 <h4 className="font-bold text-slate-800 mb-2">Can I manage my wedding budget with my partner?</h4>
                 <p className="text-sm text-slate-500">Absolutely. Our unique "Side-Split" feature lets you track individual and shared contributions in real-time.</p>
              </div>
              <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                 <h4 className="font-bold text-slate-800 mb-2">Will I lose my data if I refresh?</h4>
                 <p className="text-sm text-slate-500">Nope! We use advanced local persistence to ensure your planning progress is always saved on your device.</p>
              </div>
           </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-16 mb-20">
            <div className="col-span-1 md:col-span-1">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold">E</div>
                <span className="text-xl font-bold tracking-tight">Evently</span>
              </div>
              <p className="text-slate-400 leading-relaxed">Professional planning tools for the world's most meaningful moments.</p>
            </div>
            <div>
              <h5 className="font-bold mb-6 text-slate-300">Product</h5>
              <ul className="space-y-4 text-slate-400">
                <li><button onClick={() => scrollToSection('features')} className="hover:text-white transition-colors">Features</button></li>
                <li><button onClick={() => scrollToSection('how-it-works')} className="hover:text-white transition-colors">How it works</button></li>
                <li><button className="hover:text-white transition-colors">Templates</button></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold mb-6 text-slate-300">Company</h5>
              <ul className="space-y-4 text-slate-400">
                <li><button className="hover:text-white transition-colors">About Us</button></li>
                <li><button className="hover:text-white transition-colors">Success Stories</button></li>
                <li><button className="hover:text-white transition-colors">Contact</button></li>
              </ul>
            </div>
            <div>
              <h5 className="font-bold mb-6 text-slate-300">Support</h5>
              <ul className="space-y-4 text-slate-400">
                <li><button className="hover:text-white transition-colors">Help Center</button></li>
                <li><button className="hover:text-white transition-colors">Privacy Policy</button></li>
                <li><button className="hover:text-white transition-colors">Terms of Service</button></li>
              </ul>
            </div>
          </div>
          <div className="pt-12 border-t border-slate-800 text-center text-slate-500 text-sm">
            © {new Date().getFullYear()} Evently. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
