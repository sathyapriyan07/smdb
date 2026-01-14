
import React, { useState } from 'react';
import { User, UserRole } from '../types';
import { MOCK_USERS } from '../constants';
import { ShieldCheck, User as UserIcon, ArrowRight, Lock, Mail, Globe, UserPlus, Fingerprint } from 'lucide-react';

interface LoginViewProps {
  onLogin: (user: User) => void;
}

export const LoginView: React.FC<LoginViewProps> = ({ onLogin }) => {
  const [loginMode, setLoginMode] = useState<'selection' | 'fan' | 'curator'>('selection');
  const [authType, setAuthType] = useState<'signin' | 'signup'>('signin');

  const adminUser = MOCK_USERS.find(u => u.role === UserRole.ADMIN)!;
  const standardUser = MOCK_USERS.find(u => u.role === UserRole.USER)!;

  if (loginMode === 'selection') {
    return (
      <div className="max-w-4xl mx-auto py-20 px-6 animate-fade-up">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-black tracking-tighter mb-4 text-white uppercase">Entry Point</h2>
          <p className="text-slate-500 font-medium uppercase tracking-widest text-[10px]">Select your portal to continue into the cinematic universe.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Fan Login Card */}
          <div 
            onClick={() => setLoginMode('fan')}
            className="group cursor-pointer bg-white/5 border border-white/10 p-12 rounded-[48px] hover:border-red-600/50 transition-all hover:shadow-2xl hover:shadow-red-600/5"
          >
            <div className="w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-red-600 group-hover:text-white transition-colors">
              <UserIcon className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-3xl font-black tracking-tighter mb-4 text-white uppercase">Cinema Fan</h3>
            <p className="text-slate-500 text-sm leading-relaxed mb-8">Access personalized recommendations, bookmarks, and join the audience feed.</p>
            <div className="flex items-center gap-2 text-red-600 font-black text-[10px] uppercase tracking-widest">
              Standard Access <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
            </div>
          </div>

          {/* Admin Login Card */}
          <div 
            onClick={() => setLoginMode('curator')}
            className="group cursor-pointer bg-zinc-950 text-white p-12 rounded-[48px] hover:bg-black border border-white/5 hover:border-red-600 transition-all shadow-2xl"
          >
            <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mb-8 group-hover:bg-red-600 transition-colors">
              <ShieldCheck className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-3xl font-black tracking-tighter mb-4 text-white uppercase">Curator Portal</h3>
            <p className="text-slate-400 text-sm leading-relaxed mb-8">Editorial tools, publication controls, and platform orchestration for authorized staff.</p>
            <div className="flex items-center gap-2 text-red-500 font-black text-[10px] uppercase tracking-widest">
              Restricted Access <Lock className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-md mx-auto py-20 px-6 animate-in fade-in zoom-in-95 duration-500">
      <div className="bg-black/60 p-10 rounded-[40px] border border-white/10 text-center shadow-2xl">
        <button 
          onClick={() => setLoginMode('selection')}
          className="text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-red-600 mb-8 block mx-auto"
        >
          ← Change Portal
        </button>
        
        <h2 className="text-3xl font-black mb-2 text-white uppercase tracking-tight">
          {loginMode === 'curator' ? 'Curator Credentials' : (authType === 'signin' ? 'Sign In' : 'Sign Up')}
        </h2>
        <p className="text-slate-500 mb-10 text-[10px] font-black uppercase tracking-widest">
          {loginMode === 'curator' ? 'Secure Editorial Node' : 'Initialize your community profile'}
        </p>

        {/* Auth Toggle for Fans */}
        {loginMode === 'fan' && (
          <div className="flex bg-white/5 p-1 rounded-2xl mb-8">
            <button 
              onClick={() => setAuthType('signin')}
              className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${authType === 'signin' ? 'bg-red-600 text-white shadow-lg shadow-red-600/20' : 'text-slate-500 hover:text-white'}`}
            >
              Log In
            </button>
            <button 
              onClick={() => setAuthType('signup')}
              className={`flex-1 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${authType === 'signup' ? 'bg-red-600 text-white shadow-lg shadow-red-600/20' : 'text-slate-500 hover:text-white'}`}
            >
              Sign Up
            </button>
          </div>
        )}
        
        <div className="space-y-4">
          <div className="text-left space-y-4">
            {authType === 'signup' && loginMode === 'fan' && (
              <div>
                <label className="text-[10px] font-black uppercase text-slate-400 mb-1.5 block tracking-widest">Display Name</label>
                <div className="relative">
                  <UserIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input 
                    type="text" 
                    className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-1 ring-red-600 transition text-sm font-medium text-white"
                    placeholder="John Cinema" 
                  />
                </div>
              </div>
            )}
            <div>
              <label className="text-[10px] font-black uppercase text-slate-400 mb-1.5 block tracking-widest">Identification</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="email" 
                  defaultValue={loginMode === 'curator' ? adminUser.email : (authType === 'signin' ? standardUser.email : '')}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-1 ring-red-600 transition text-sm font-medium text-white"
                  placeholder="name@portal.com" 
                />
              </div>
            </div>
            <div>
              <label className="text-[10px] font-black uppercase text-slate-400 mb-1.5 block tracking-widest">Security Token</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="password" 
                  defaultValue="password"
                  className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 outline-none focus:ring-1 ring-red-600 transition text-sm text-white"
                  placeholder="••••••••" 
                />
              </div>
            </div>
          </div>

          <button 
            onClick={() => onLogin(loginMode === 'curator' ? adminUser : standardUser)}
            className={`w-full py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] transition-all shadow-xl group flex items-center justify-center gap-3 ${
              loginMode === 'curator' 
                ? 'bg-zinc-900 text-white hover:bg-red-600 shadow-slate-950/20 border border-white/10' 
                : 'bg-red-600 text-white hover:bg-red-700 shadow-red-600/20'
            }`}
          >
            {authType === 'signin' ? (
              <>Establish Connection <Fingerprint className="w-4 h-4 group-hover:scale-110 transition-transform" /></>
            ) : (
              <>Initialize Identity <UserPlus className="w-4 h-4 group-hover:scale-110 transition-transform" /></>
            )}
          </button>
        </div>

        <div className="mt-8 flex items-center justify-center gap-4">
          <div className="w-8 h-px bg-white/10"></div>
          <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Legacy Access</span>
          <div className="w-8 h-px bg-white/10"></div>
        </div>

        <div className="mt-6 flex justify-center gap-4">
          <button className="p-3 bg-white/5 rounded-xl text-slate-400 hover:text-red-600 transition">
             <Globe className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
