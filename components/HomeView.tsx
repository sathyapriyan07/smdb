
import React, { useState, useRef } from 'react';
import { Post, PostType } from '../types';
import { GENRES } from '../constants';
import { MovieCard } from './MovieCard';
import { Filter, Play, ChevronRight, ChevronLeft } from 'lucide-react';

interface HomeViewProps {
  posts: Post[];
  onPostClick: (post: Post) => void;
}

export const HomeView: React.FC<HomeViewProps> = ({ posts, onPostClick }) => {
  const [selectedGenre, setSelectedGenre] = useState<string | null>(null);
  const movieScrollRef = useRef<HTMLDivElement>(null);
  const seriesScrollRef = useRef<HTMLDivElement>(null);
  
  const featured = posts.find(p => p.featured) || posts[0];
  const filteredPosts = selectedGenre 
    ? posts.filter(p => p.genres.includes(selectedGenre))
    : posts;
    
  const recent = [...filteredPosts].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  
  const trendingMovies = [...posts]
    .filter(p => p.type === PostType.MOVIE)
    .sort((a, b) => b.viewsCount - a.viewsCount)
    .slice(0, 10);

  const trendingSeries = [...posts]
    .filter(p => p.type === PostType.SERIES)
    .sort((a, b) => b.viewsCount - a.viewsCount)
    .slice(0, 10);

  const scroll = (ref: React.RefObject<HTMLDivElement | null>, direction: 'left' | 'right') => {
    if (ref.current) {
      const { scrollLeft, clientWidth } = ref.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      ref.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  const TrendingSlider = ({ 
    title, 
    items, 
    scrollRef 
  }: { 
    title: string, 
    items: Post[], 
    scrollRef: React.RefObject<HTMLDivElement | null> 
  }) => (
    <section className="space-y-8 relative overflow-hidden -mx-6 md:-mx-12 px-6 md:px-12">
      <div className="flex items-center justify-between mb-4">
        <div className="space-y-1">
          <h2 className="text-2xl md:text-3xl font-black tracking-tight text-white uppercase">{title}</h2>
          <div className="w-16 h-1 bg-red-600 rounded-full"></div>
        </div>
      </div>
      
      <div className="relative group/slider">
        <button 
          onClick={() => scroll(scrollRef, 'left')}
          className="absolute left-0 top-[40%] -translate-y-1/2 z-50 p-4 bg-black/80 backdrop-blur-xl rounded-full border border-white/5 opacity-0 group-hover/slider:opacity-100 transition-all hidden md:flex items-center justify-center hover:bg-red-600 hover:text-white hover:scale-110 shadow-2xl"
        >
          <ChevronLeft className="w-8 h-8" />
        </button>
        <button 
          onClick={() => scroll(scrollRef, 'right')}
          className="absolute right-0 top-[40%] -translate-y-1/2 z-50 p-4 bg-black/80 backdrop-blur-xl rounded-full border border-white/5 opacity-0 group-hover/slider:opacity-100 transition-all hidden md:flex items-center justify-center hover:bg-red-600 hover:text-white hover:scale-110 shadow-2xl"
        >
          <ChevronRight className="w-8 h-8" />
        </button>

        <div 
          ref={scrollRef}
          className="flex gap-1 md:gap-4 overflow-x-auto no-scrollbar py-12 px-8 md:px-16 snap-x snap-mandatory scroll-smooth"
        >
          {items.map((post, index) => (
            <div 
              key={post.id} 
              onClick={() => onPostClick(post)}
              className="flex-shrink-0 relative group/card cursor-pointer snap-start flex items-end min-w-[200px] md:min-w-[320px] pt-10"
            >
              <span className="absolute left-[-20px] md:left-[-40px] bottom-[-20px] md:bottom-[-35px] z-0 text-[180px] md:text-[260px] font-black leading-none text-outline select-none opacity-20 group-hover/card:opacity-40 transition-all duration-500 italic transform translate-y-4">
                {index + 1}
              </span>

              <div className="relative z-10 w-44 md:w-72 aspect-[2/3] rounded-xl md:rounded-2xl overflow-hidden glass ring-1 ring-white/5 transition-all duration-500 group-hover/card:scale-[1.05] group-hover/card:-translate-y-4 group-hover/card:shadow-[0_20px_50px_rgba(220,38,38,0.15)] group-hover/card:ring-red-600/30">
                <img 
                  src={post.posterImage || post.bannerImage} 
                  className="w-full h-full object-cover grayscale-[30%] group-hover:grayscale-0 transition duration-500"
                  alt={post.title}
                />
                
                {post.ottPlatform && (
                  <div className="absolute top-3 left-3 glass border border-white/10 px-2 py-1 rounded-md text-[8px] font-black uppercase tracking-[0.2em] text-white flex items-center gap-1.5 backdrop-blur-md shadow-xl group-hover/card:border-red-600/30 transition-colors">
                    <Play className="w-2 h-2 text-red-600 fill-current" /> {post.ottPlatform}
                  </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-transparent to-transparent opacity-0 group-hover/card:opacity-100 transition-all duration-300 flex flex-col justify-end p-6">
                    <p className="text-sm font-black text-white uppercase truncate mb-1 translate-y-4 group-hover/card:translate-y-0 transition-transform duration-500 delay-75">{post.title}</p>
                    <p className="text-[10px] font-bold text-red-500 uppercase tracking-[0.2em] translate-y-4 group-hover/card:translate-y-0 transition-transform duration-500 delay-150">{post.genres[0]} • {post.rating}★</p>
                </div>
              </div>
            </div>
          ))}
          <div className="flex-shrink-0 w-24"></div>
        </div>
      </div>
    </section>
  );

  return (
    <div className="space-y-24 md:space-y-32">
      {/* Cinematic Split Hero */}
      {!selectedGenre && (
        <section 
          className="relative min-h-[500px] md:min-h-[600px] flex items-center group animate-fade-up"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center w-full">
            <div className="space-y-8 relative z-10">
              <div className="flex items-center gap-3">
                 <div className="px-4 py-1 rounded-full glass border-red-600/20 text-red-600 text-[9px] font-black uppercase tracking-widest flex items-center gap-2">
                   <div className="w-1.5 h-1.5 bg-red-600 rounded-full animate-pulse"></div>
                   Editor's Spotlight
                 </div>
                 <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{featured.language} • {featured.releaseYear}</span>
              </div>
              <h1 className="text-5xl md:text-8xl font-black text-white leading-[0.9] tracking-tighter uppercase">
                {featured.title}
              </h1>
              <p className="text-slate-400 text-lg md:text-xl font-medium max-w-lg leading-relaxed">
                {featured.spoilerFreeSummary}
              </p>
              <div className="flex items-center gap-6 pt-4">
                <button 
                  onClick={() => onPostClick(featured)}
                  className="bg-red-600 text-white px-8 py-4 rounded-2xl font-black text-[11px] uppercase tracking-widest flex items-center gap-3 hover:scale-105 transition-all shadow-xl shadow-red-600/20 active:scale-95"
                >
                  Read Critique <Play className="w-3.5 h-3.5 fill-white" />
                </button>
              </div>
            </div>

            <div className="relative flex items-center justify-center lg:justify-end pr-10">
              <div className="relative w-72 md:w-96 aspect-[2/3] animate-float">
                <div 
                  className="absolute inset-0 bg-red-600/10 blur-[100px] -z-10 rounded-full scale-110"
                ></div>
                <div className="absolute -left-12 -top-12 w-full h-full glass rounded-[32px] rotate-[-6deg] opacity-20 -z-10"></div>
                <div 
                  className="w-full h-full rounded-[32px] overflow-hidden shadow-2xl ring-1 ring-white/10 cursor-pointer"
                  onClick={() => onPostClick(featured)}
                >
                  <img 
                    src={featured.posterImage || featured.bannerImage} 
                    className="w-full h-full object-cover" 
                    alt={featured.title}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Trending Sliders */}
      {!selectedGenre && (
        <>
          <TrendingSlider 
            title="Trending Movies" 
            items={trendingMovies} 
            scrollRef={movieScrollRef} 
          />
          <TrendingSlider 
            title="Popular Series" 
            items={trendingSeries} 
            scrollRef={seriesScrollRef} 
          />
        </>
      )}

      {/* Main Feed with Glass Filters */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
        <div className="lg:col-span-8 space-y-16">
          <div className="glass p-8 rounded-[32px] border border-white/5 space-y-6">
            <div className="flex items-center gap-3">
              <Filter className="w-4 h-4 text-red-600" />
              <h2 className="text-[10px] font-black tracking-[0.3em] uppercase text-slate-400">Cinematic Taxonomy</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {GENRES.map(genre => (
                <button
                  key={genre}
                  onClick={() => setSelectedGenre(genre === selectedGenre ? null : genre)}
                  className={`px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                    selectedGenre === genre 
                      ? 'bg-red-600 text-white shadow-lg shadow-red-600/20' 
                      : 'bg-white/5 text-slate-500 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {genre}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-20">
            {recent.map(post => (
              <MovieCard key={post.id} post={post} onClick={() => onPostClick(post)} />
            ))}
          </div>
        </div>

        <aside className="lg:col-span-4 space-y-20">
          <section className="glass p-10 rounded-[40px] border border-white/5 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/5 blur-[60px] rounded-full"></div>
            <h4 className="text-xl font-black mb-4 tracking-tighter text-white">Join the Protocol</h4>
            <p className="text-[11px] text-slate-500 mb-8 leading-relaxed font-medium uppercase tracking-wider">Cinematic intelligence, delivered.</p>
            <input type="email" placeholder="Email coordinates" className="w-full bg-black/40 border border-white/10 rounded-2xl px-5 py-4 text-sm mb-4 outline-none focus:ring-1 ring-red-600 transition text-center text-white" />
            <button className="w-full bg-red-600 text-white py-4 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:bg-red-700 hover:scale-105 transition-all shadow-xl shadow-red-600/20">Establish Connection</button>
          </section>

          <section className="space-y-10">
            <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-500">Popular Transmissions</h3>
            <div className="space-y-8">
              {posts.slice(0, 4).map((post) => (
                <div key={post.id} onClick={() => onPostClick(post)} className="flex gap-4 items-center group cursor-pointer">
                  <div className="w-14 h-14 rounded-2xl overflow-hidden glass ring-1 ring-white/10 flex-shrink-0">
                    <img src={post.posterImage || post.bannerImage} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" alt="" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm leading-tight text-slate-300 group-hover:text-red-500 transition">{post.title}</h4>
                    <p className="text-[9px] text-slate-600 uppercase font-black tracking-widest mt-1">{post.genres[0]} • {post.rating}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
};
