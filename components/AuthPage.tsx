
import React, { useState, useContext, useEffect } from 'react';
import { AppContext } from '../App';

interface Props {
  mode: 'login' | 'signup';
}

const AuthPage: React.FC<Props> = ({ mode }) => {
  const context = useContext(AppContext);
  const [isLogin, setIsLogin] = useState(mode === 'login');
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [error, setError] = useState('');

  useEffect(() => {
    setIsLogin(mode === 'login');
  }, [mode]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.email || !formData.password || (!isLogin && !formData.name)) {
      setError('Please fill in all fields.');
      return;
    }

    // Simulate successful login/signup
    context?.setUser({
      name: isLogin ? (formData.email.split('@')[0]) : formData.name,
      email: formData.email
    });
    context?.setCurrentView('app');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4 md:p-6">
      <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 bg-white rounded-[2rem] md:rounded-[2.5rem] shadow-2xl overflow-hidden shadow-indigo-100">
        <div className="bg-indigo-600 p-12 text-white flex flex-col justify-between hidden md:flex">
          <div>
            <button 
              onClick={() => context?.setCurrentView('landing')}
              className="flex items-center gap-2 text-indigo-200 hover:text-white mb-8 transition-colors font-medium text-sm"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
              Back to site
            </button>
            <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center text-2xl font-black mb-8">E</div>
            <h1 className="text-5xl font-black tracking-tighter leading-tight mb-4">Plan. Budget.<br/>Celebrate.</h1>
            <p className="text-indigo-100 text-lg max-w-xs opacity-80">The professional planning suite for weddings, conferences, and life's biggest milestones.</p>
          </div>
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">✨</div>
              <div className="text-sm font-medium">Over 12,000 successful events planned.</div>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">💰</div>
              <div className="text-sm font-medium">Smart budget tracking & alerts.</div>
            </div>
          </div>
        </div>

        <div className="p-8 md:p-16 relative">
          <button 
            onClick={() => context?.setCurrentView('landing')}
            className="md:hidden absolute top-6 right-8 text-slate-400 hover:text-slate-600"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>

          <div className="mb-10">
            <h2 className="text-3xl font-black text-slate-800 tracking-tight mb-2">
              {isLogin ? 'Welcome Back' : 'Get Started'}
            </h2>
            <p className="text-slate-500">
              {isLogin ? "Continue your journey to a perfect event." : "Start your professional planning experience today."}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {!isLogin && (
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-widest text-[10px]">Full Name</label>
                <input 
                  type="text"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={e => setFormData({...formData, name: e.target.value})}
                  className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all"
                />
              </div>
            )}
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-widest text-[10px]">Email Address</label>
              <input 
                type="email"
                placeholder="john@example.com"
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
                className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-widest text-[10px]">Password</label>
              <input 
                type="password"
                placeholder="••••••••"
                value={formData.password}
                onChange={e => setFormData({...formData, password: e.target.value})}
                className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all"
              />
            </div>

            {error && <div className="text-rose-500 text-sm font-medium">{error}</div>}

            <button className="w-full py-5 bg-indigo-600 hover:bg-indigo-700 text-white font-black rounded-2xl transition-all shadow-xl shadow-indigo-100 tracking-wide">
              {isLogin ? 'SIGN IN' : 'CREATE ACCOUNT'}
            </button>
          </form>

          <div className="mt-8 text-center">
            <button 
              onClick={() => {
                setIsLogin(!isLogin);
                context?.setCurrentView(isLogin ? 'signup' : 'login');
              }}
              className="text-slate-500 font-medium hover:text-indigo-600 transition-colors"
            >
              {isLogin ? "Don't have an account? Sign Up" : "Already have an account? Sign In"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
