
import React from 'react';
import { Post } from '../types';
import { MovieCard } from './MovieCard';
import { Bookmark, Sparkles, ArrowRight } from 'lucide-react';

interface WatchlistViewProps {
  posts: Post[];
  onPostClick: (post: Post) => void;
  onNavigate: (route: any) => void;
}

export const WatchlistView: React.FC<WatchlistViewProps> = ({ posts, onPostClick, onNavigate }) => {
  return (
    <div className="space-y-12 animate-fade-up min-h-[60vh]">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 pb-12 border-b border-slate-100 dark:border-white/5">
        <div>
          <div className="flex items-center gap-3 text-red-600 mb-4">
            <Bookmark className="w-6 h-6 fill-current" />
            <span className="text-[10px] font-black uppercase tracking-[0.4em]">Personal Archive</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-tight">My<br/>Watchlist</h1>
          <p className="text-slate-500 font-medium max-w-md mt-6">
            Your curated collection of must-watch Tamil & Malayalam cinema. {posts.length} {posts.length === 1 ? 'entry' : 'entries'} saved.
          </p>
        </div>
        
        {posts.length > 0 && (
          <button className="bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-8 py-5 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-3 hover:opacity-90 transition shadow-2xl active:scale-95">
            Share My List <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>

      {posts.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16">
          {posts.map(post => (
            <MovieCard key={post.id} post={post} onClick={() => onPostClick(post)} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-32 text-center animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <div className="w-24 h-24 bg-slate-50 dark:bg-white/5 rounded-[40px] flex items-center justify-center mb-10 border border-slate-100 dark:border-white/10 group-hover:rotate-12 transition-transform">
            <Bookmark className="w-10 h-10 text-slate-300 dark:text-slate-600" />
          </div>
          <h2 className="text-3xl font-black mb-4">Your collection is empty</h2>
          <p className="text-slate-500 max-w-sm mb-12 font-medium">
            Explore our curated feed and save the movies that spark your interest for later viewing.
          </p>
          <div className="flex flex-col sm:flex-row gap-6">
            <button 
              onClick={() => onNavigate('home')}
              className="bg-red-600 text-white px-10 py-5 rounded-2xl font-black text-[11px] uppercase tracking-widest flex items-center gap-3 shadow-xl shadow-red-600/20 hover:bg-red-700 transition"
            >
              Explore Feed
            </button>
            <button 
              onClick={() => onNavigate('recommendations')}
              className="bg-indigo-600 text-white px-10 py-5 rounded-2xl font-black text-[11px] uppercase tracking-widest flex items-center gap-3 shadow-xl shadow-indigo-600/20 hover:bg-indigo-700 transition"
            >
              <Sparkles className="w-4 h-4" /> AI Recommendations
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
