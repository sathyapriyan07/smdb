
import React, { useState, useEffect } from 'react';
import { User, UserRole } from '../types';
import { Film, Menu, X, LayoutDashboard, Compass, Home, ArrowRight, ShieldCheck, LogOut, Bookmark, Twitter, Instagram, Database, UserPlus, Sparkles } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  currentUser: User | null;
  currentRoute: string;
  onNavigate: (route: any, post?: any) => void;
  onSearch: (query: string) => void;
  onLogout: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, currentUser, currentRoute, onNavigate, onLogout }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    if (isMenuOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'unset';
  }, [isMenuOpen]);

  const canAccessAdmin = currentUser?.role === UserRole.ADMIN || (currentUser?.role === UserRole.EDITOR && currentUser?.isApproved);

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'browse', label: 'Registry', icon: Database },
    { id: 'recommendations', label: 'AI Recs', icon: Sparkles },
    ...(!currentUser ? [{ id: 'login', label: 'Join Protocol', icon: UserPlus }] : []),
    { id: 'watchlist', label: 'Archive', auth: true, icon: Bookmark }
  ];

  return (
    <div className="min-h-screen">
      <nav className="fixed top-0 left-0 right-0 z-[60] h-16 md:h-20 glass-header">
        <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between">
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => onNavigate('home')}>
            <div className="bg-red-600 w-8 h-8 rounded-lg flex items-center justify-center group-hover:rotate-12 transition-all shadow-lg shadow-red-600/30">
              <Film className="text-white w-4.5 h-4.5" />
            </div>
            <span className="text-base md:text-xl font-extrabold tracking-tight">whatthefish <span className="text-red-600">bro</span></span>
          </div>

          <div className="hidden md:flex items-center gap-10">
            <div className="flex items-center gap-8">
              {navItems.map((item) => (
                (!item.auth || currentUser) && (
                  <button 
                    key={item.id}
                    onClick={() => onNavigate(item.id)}
                    className={`text-[10px] font-black uppercase tracking-[0.2em] hover:text-red-500 transition relative py-2 flex items-center gap-2 ${currentRoute === item.id ? 'text-red-600' : 'text-slate-400'}`}
                  >
                    {item.label}
                    {currentRoute === item.id && <div className="absolute -bottom-1 left-0 right-0 h-0.5 bg-red-600 rounded-full" />}
                  </button>
                )
              ))}
              {canAccessAdmin && (
                <button 
                  onClick={() => onNavigate('admin')}
                  className={`text-[10px] font-black uppercase tracking-[0.2em] hover:text-red-500 transition flex items-center gap-2 py-2 ${currentRoute === 'admin' ? 'text-red-600' : 'text-slate-400'}`}
                >
                  Dashboard <ShieldCheck className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
            
            <div className="flex items-center gap-6 pl-10 border-l border-white/10">
              {currentUser ? (
                <div className="relative group flex items-center gap-3 cursor-pointer">
                  <img src={currentUser.image} className="w-9 h-9 rounded-full ring-2 ring-transparent group-hover:ring-red-600 transition shadow-xl" />
                  <div className="absolute top-12 right-0 w-56 bg-zinc-950 border border-white/10 shadow-2xl rounded-2xl p-2 hidden group-hover:block">
                    <div className="px-4 py-3 border-b border-white/5 mb-1">
                      <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">{currentUser.role}</p>
                      <p className="text-sm font-bold truncate text-white">{currentUser.name}</p>
                    </div>
                    <button 
                      onClick={onLogout}
                      className="w-full text-left px-4 py-3 text-[10px] font-black uppercase tracking-widest text-red-500 hover:bg-red-500/10 rounded-xl flex items-center gap-3 transition"
                    >
                      <LogOut className="w-4 h-4" /> Sign Out
                    </button>
                  </div>
                </div>
              ) : (
                <button 
                  onClick={() => onNavigate('login')} 
                  className="bg-red-600 text-white px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition shadow-lg shadow-red-600/20"
                >
                  Protocol Entry
                </button>
              )}
            </div>
          </div>

          <button onClick={() => setIsMenuOpen(true)} className="p-2 text-slate-400 md:hidden">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-[100] bg-black animate-fade-up">
          <div className="p-6 flex justify-between items-center border-b border-white/10">
            <span className="text-xl font-extrabold tracking-tight">whatthefish <span className="text-red-600">bro</span></span>
            <button onClick={() => setIsMenuOpen(false)} className="p-2 text-white">
              <X className="w-8 h-8" />
            </button>
          </div>
          <div className="flex flex-col p-12 gap-8">
            {navItems.map((item) => (
              (!item.auth || currentUser) && (
                <button 
                  key={item.id}
                  onClick={() => { onNavigate(item.id); setIsMenuOpen(false); }}
                  className="text-3xl font-black uppercase tracking-tighter text-left hover:text-red-600 transition"
                >
                  {item.label}
                </button>
              )
            ))}
            {currentUser && (
              <button 
                onClick={() => { onLogout(); setIsMenuOpen(false); }}
                className="text-3xl font-black uppercase tracking-tighter text-left text-red-600 mt-12"
              >
                Sign Out
              </button>
            )}
          </div>
        </div>
      )}

      <main className="pt-24 md:pt-32 pb-32 md:pb-20 px-6 max-w-7xl mx-auto min-h-screen">
        {children}
      </main>

      <footer className="border-t border-white/5 py-16 px-6 mt-20 bg-black/40">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex items-center gap-3">
            <Film className="text-red-600 w-5 h-5" />
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">WTF BRO CINEMA PROTOCOL • v2.5</p>
          </div>
          <div className="flex gap-8 items-center text-slate-500 text-[10px] font-black uppercase tracking-widest">
            <span>© 2024 REGISTRY</span>
            <Twitter className="w-4 h-4 hover:text-white transition-colors cursor-pointer" />
            <Instagram className="w-4 h-4 hover:text-white transition-colors cursor-pointer" />
          </div>
        </div>
      </footer>
    </div>
  );
};
