
import React, { useState, useMemo } from 'react';
import { Post, Language, PostType, ProductionStatus } from '../types';
import { GENRES } from '../constants';
import { MovieCard } from './MovieCard';
import { Search, Filter, SlidersHorizontal, LayoutGrid, List } from 'lucide-react';

interface BrowseViewProps {
  posts: Post[];
  onPostClick: (post: Post) => void;
}

export const BrowseView: React.FC<BrowseViewProps> = ({ posts, onPostClick }) => {
  const [filterLanguage, setFilterLanguage] = useState<Language | 'All'>('All');
  const [filterType, setFilterType] = useState<PostType | 'All'>('All');
  const [selectedGenres, setSelectedGenres] = useState<string[]>([]);
  const [search, setSearch] = useState('');

  const filteredResults = useMemo(() => {
    return posts.filter(p => {
      const matchLang = filterLanguage === 'All' || p.language === filterLanguage;
      const matchType = filterType === 'All' || p.type === filterType;
      const matchGenre = selectedGenres.length === 0 || selectedGenres.some(g => p.genres.includes(g));
      const matchSearch = p.title.toLowerCase().includes(search.toLowerCase()) || 
                          p.director.toLowerCase().includes(search.toLowerCase()) ||
                          p.tags.some(t => t.toLowerCase().includes(search.toLowerCase()));
      return matchLang && matchType && matchGenre && matchSearch;
    });
  }, [posts, filterLanguage, filterType, selectedGenres, search]);

  const toggleGenre = (genre: string) => {
    setSelectedGenres(prev => 
      prev.includes(genre) ? prev.filter(g => g !== genre) : [...prev, genre]
    );
  };

  return (
    <div className="space-y-16 animate-fade-up">
      <div className="space-y-4">
        <h1 className="text-5xl md:text-8xl font-black tracking-tighter uppercase leading-[0.9]">The Registry</h1>
        <p className="text-slate-500 font-bold uppercase tracking-[0.4em] text-[10px]">Deep-link cinematic index & metadata</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
        {/* Sidebar Filters */}
        <aside className="space-y-10 lg:sticky lg:top-32 h-fit">
          <div className="relative group">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 group-focus-within:text-red-500 transition-colors" />
            <input 
              type="text" 
              placeholder="Search Index..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-sm focus:ring-1 ring-red-600 outline-none transition"
            />
          </div>

          <div className="space-y-6">
            <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500 flex items-center gap-2">
              <SlidersHorizontal className="w-3.5 h-3.5" /> Linguistic Root
            </h3>
            <div className="flex flex-col gap-2">
              {['All', Language.TAMIL, Language.MALAYALAM].map(l => (
                <button 
                  key={l}
                  onClick={() => setFilterLanguage(l as any)}
                  className={`text-left px-5 py-3 rounded-xl text-[11px] font-bold transition-all ${filterLanguage === l ? 'bg-red-600 text-white' : 'hover:bg-white/5 text-slate-400'}`}
                >
                  {l} Cinema
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500">Format Modality</h3>
            <div className="flex flex-col gap-2">
              {['All', PostType.MOVIE, PostType.SERIES].map(t => (
                <button 
                  key={t}
                  onClick={() => setFilterType(t as any)}
                  className={`text-left px-5 py-3 rounded-xl text-[11px] font-bold transition-all ${filterType === t ? 'bg-red-600 text-white' : 'hover:bg-white/5 text-slate-400'}`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500">Taxonomy</h3>
            <div className="flex flex-wrap gap-2">
              {GENRES.map(g => (
                <button 
                  key={g}
                  onClick={() => toggleGenre(g)}
                  className={`px-3 py-1.5 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all ${selectedGenres.includes(g) ? 'bg-red-600 text-white' : 'bg-white/5 text-slate-500 hover:text-white'}`}
                >
                  {g}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Results Grid */}
        <div className="lg:col-span-3 space-y-8">
          <div className="flex items-center justify-between border-b border-white/5 pb-6">
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">
              Found {filteredResults.length} index {filteredResults.length === 1 ? 'entry' : 'entries'}
            </p>
            <div className="flex gap-2">
              <button className="p-2 glass text-red-500 rounded-lg"><LayoutGrid className="w-4 h-4" /></button>
              <button className="p-2 glass text-slate-500 rounded-lg hover:text-white transition"><List className="w-4 h-4" /></button>
            </div>
          </div>

          {filteredResults.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {filteredResults.map(post => (
                <MovieCard key={post.id} post={post} onClick={() => onPostClick(post)} />
              ))}
            </div>
          ) : (
            <div className="py-32 text-center glass rounded-[40px] border-dashed border-white/10">
              <p className="text-slate-500 font-medium italic">No entries match your registry criteria.</p>
              <button onClick={() => { setFilterLanguage('All'); setFilterType('All'); setSelectedGenres([]); setSearch(''); }} className="mt-4 text-[10px] font-black uppercase text-red-600 underline">Reset Index Filters</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
