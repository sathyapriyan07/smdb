
import React, { useState, useMemo } from 'react';
import { Post, User, PostType, Episode } from '../types';
import { MovieCard } from './MovieCard';
import { 
  Star, 
  Heart,
  Bookmark,
  Send,
  AlertCircle,
  Tv,
  ExternalLink,
  Users,
  Clapperboard,
  Database,
  Info,
  Layers,
  Calendar,
  Clock,
  Play,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

interface PostViewProps {
  post: Post;
  posts: Post[];
  user: User | null;
  onPostClick: (post: Post) => void;
  onToggleBookmark: (postId: string) => void;
}

export const PostView: React.FC<PostViewProps> = ({ post, posts, user, onPostClick, onToggleBookmark }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'cast' | 'seasons' | 'audience'>('overview');
  const [showSpoilers, setShowSpoilers] = useState(false);
  const [expandedSeason, setExpandedSeason] = useState<number | null>(1);
  
  const isBookmarked = user?.bookmarks.includes(post.id);

  const similarPicks = useMemo(() => {
    return posts
      .filter(p => p.id !== post.id && (p.language === post.language || p.genres.some(g => post.genres.includes(g))))
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 3);
  }, [post, posts]);

  const renderContent = (content: string) => {
    return content.split('\n').map((line, i) => {
      const spoilerRegex = /\[SPOILER\](.*?)\[\/SPOILER\]/g;
      if (spoilerRegex.test(line)) {
        return (
          <div key={i} className="my-8">
            {!showSpoilers ? (
              <button 
                onClick={() => setShowSpoilers(true)}
                className="w-full p-8 rounded-[24px] glass border-dashed border-red-600/30 flex flex-col items-center gap-3 transition hover:bg-red-600/5"
              >
                <AlertCircle className="w-5 h-5 text-red-600" />
                <p className="font-black text-red-600 uppercase tracking-widest text-[10px]">Spoiler Warning: Hidden Plot Detail</p>
              </button>
            ) : (
              <div className="p-8 rounded-[24px] glass border-red-600/20 animate-fade-up">
                <p className="text-[10px] font-black text-red-600 uppercase tracking-[0.3em] mb-4 text-center">Database Insight</p>
                <p className="text-lg leading-relaxed text-slate-300">{line.replace(/\[SPOILER\]|\[\/SPOILER\]/g, '')}</p>
                <button onClick={() => setShowSpoilers(false)} className="mt-4 text-[9px] font-black text-slate-500 uppercase tracking-widest hover:text-white transition-all underline mx-auto block">Mask spoilers</button>
              </div>
            )}
          </div>
        );
      }
      return <p key={i} className="mb-6 text-lg leading-relaxed text-slate-400 font-medium">{line}</p>;
    });
  };

  const QuickFact = ({ icon: Icon, label, value }: { icon: any, label: string, value: string }) => (
    <div className="flex items-center gap-3 glass px-5 py-4 rounded-2xl border-white/5">
      <div className="p-2.5 bg-red-600/10 rounded-xl">
        <Icon className="w-4 h-4 text-red-600" />
      </div>
      <div>
        <p className="text-[9px] font-black text-slate-500 uppercase tracking-wider">{label}</p>
        <p className="text-sm font-bold text-white">{value}</p>
      </div>
    </div>
  );

  // Fix: Explicitly type EpisodeItem as a React functional component to handle internal React props like 'key' when rendered in lists
  const EpisodeItem: React.FC<{ episode: Episode }> = ({ episode }) => (
    <div className="group/ep flex items-start gap-6 py-6 border-b border-white/5 last:border-0 hover:bg-red-600/[0.03] px-4 -mx-4 rounded-xl transition-all">
      <div className="flex-shrink-0 w-12 h-12 glass rounded-2xl flex items-center justify-center font-black text-lg text-red-600 ring-1 ring-white/10 group-hover/ep:bg-red-600 group-hover/ep:text-white transition-all">
        {episode.number}
      </div>
      <div className="flex-1 space-y-2">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-2">
          <h5 className="text-lg font-black text-white group-hover/ep:text-red-500 transition-colors uppercase tracking-tight">{episode.title}</h5>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 text-[10px] font-black text-slate-500 uppercase tracking-widest bg-white/5 px-3 py-1 rounded-lg">
              <Clock className="w-3 h-3 text-red-500" /> {episode.runtime}
            </span>
            <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest bg-white/5 px-3 py-1 rounded-lg">
              {episode.airDate}
            </span>
          </div>
        </div>
        <p className="text-sm text-slate-400 leading-relaxed font-medium">
          {episode.synopsis}
        </p>
      </div>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto animate-fade-up pb-32 px-4">
      {/* Cinematic Hero Section */}
      <div className="flex flex-col lg:flex-row gap-16 items-start">
        <div className="w-full lg:w-[400px] flex-shrink-0">
          <div className="relative group">
            <img 
              src={post.posterImage || post.bannerImage} 
              className="w-full aspect-[2/3] object-cover rounded-[40px] shadow-2xl ring-1 ring-white/10"
              alt={post.title}
            />
          </div>
        </div>
        
        <div className="flex-1 space-y-8">
          <div className="flex flex-wrap items-center gap-4">
            <span className="text-[10px] font-black bg-red-600 text-white px-4 py-2 rounded-xl uppercase tracking-[0.2em]">{post.type}</span>
            <span className="text-[10px] font-black glass px-4 py-2 rounded-xl uppercase tracking-[0.2em] text-slate-400">{post.language}</span>
            <span className="text-[10px] font-black glass px-4 py-2 rounded-xl uppercase tracking-[0.2em] text-slate-400">{post.certification} • {post.releaseYear}</span>
            {post.status && <span className="text-[10px] font-black bg-white/10 px-4 py-2 rounded-xl uppercase tracking-[0.2em] text-white">{post.status}</span>}
          </div>
          
          <h1 className="text-5xl lg:text-8xl font-black tracking-tighter leading-[0.9] text-white uppercase">{post.title}</h1>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <QuickFact icon={Star} label="Rating" value={`${post.rating}/5.0`} />
            <QuickFact icon={Clapperboard} label="Director" value={post.director} />
            <QuickFact icon={Calendar} label="Release" value={post.releaseYear.toString()} />
            {post.budget && <QuickFact icon={Database} label="Budget" value={post.budget} />}
            {post.productionHouse && <QuickFact icon={Layers} label="Production" value={post.productionHouse} />}
          </div>

          <div className="glass p-8 rounded-[32px] flex flex-col md:flex-row items-center justify-between gap-8 border-red-600/5">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-slate-500">
                <Tv className="w-4 h-4 text-red-600" />
                <span className="text-[9px] font-black uppercase tracking-widest">Digital Rights Managed By</span>
              </div>
              <p className="text-2xl font-black text-white">{post.ottPlatform || 'Theatrical Exclusive'}</p>
            </div>
            {post.ottUrl && (
              <a 
                href={post.ottUrl} 
                target="_blank"
                rel="noopener noreferrer"
                className="bg-red-600 text-white px-10 py-4 rounded-2xl font-black text-[11px] uppercase tracking-widest flex items-center gap-3 shadow-xl shadow-red-600/20 hover:scale-105 active:scale-95 transition"
              >
                Stream Now <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>

          <div className="flex gap-4 pt-4">
            <button className="p-5 glass rounded-2xl hover:bg-red-600 hover:text-white transition-all group">
              <Heart className="w-6 h-6 group-hover:fill-current" />
            </button>
            <button 
              onClick={() => onToggleBookmark(post.id)}
              className={`flex-1 flex items-center justify-center gap-3 px-8 rounded-2xl font-black text-[11px] uppercase tracking-widest transition-all ${
                isBookmarked 
                  ? 'bg-red-600 text-white shadow-xl shadow-red-600/20' 
                  : 'glass text-white hover:bg-white/5'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-white' : ''}`} />
              {isBookmarked ? 'In Local Database' : 'Add to Collection'}
            </button>
          </div>
        </div>
      </div>

      {/* Tabs System */}
      <div className="mt-24 sticky top-16 md:top-20 z-40 bg-black/80 backdrop-blur-2xl border-b border-white/5 py-4 flex gap-12 overflow-x-auto no-scrollbar mb-16 px-2">
        {[
          { id: 'overview', label: 'Overview', icon: Info },
          { id: 'cast', label: 'Cast & Crew', icon: Users },
          ...(post.type === PostType.SERIES ? [{ id: 'seasons', label: 'Seasons', icon: Layers }] : []),
          { id: 'audience', label: 'Audience Feed', icon: Send }
        ].map(tab => (
          <button 
            key={tab.id}
            onClick={() => setActiveTab(tab.id as any)}
            className={`text-xs font-black uppercase tracking-[0.2em] whitespace-nowrap transition-all relative py-3 flex items-center gap-3 ${
              activeTab === tab.id 
                ? 'text-red-500' 
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
            {activeTab === tab.id && (
              <div className="absolute -bottom-4 left-0 right-0 h-1 bg-red-600 rounded-t-full shadow-[0_-4px_12px_rgba(220,38,38,0.5)]" />
            )}
          </button>
        ))}
      </div>

      <div className="min-h-[400px]">
        {activeTab === 'overview' && (
          <div className="prose prose-invert max-w-none animate-fade-up">
            <h2 className="text-3xl font-black mb-8 text-white uppercase tracking-tighter">Synopsis</h2>
            <p className="text-2xl text-white leading-relaxed font-bold mb-12 italic border-l-4 border-red-600 pl-8">{post.spoilerFreeSummary}</p>
            {renderContent(post.fullContent)}
          </div>
        )}

        {activeTab === 'cast' && (
          <div className="animate-fade-up space-y-20">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
               <div className="space-y-8">
                  <h3 className="text-xl font-black uppercase tracking-widest text-red-500">Directors</h3>
                  <div className="group flex items-center gap-5 glass p-6 rounded-3xl border-white/5">
                    <img src={post.directorImage || `https://ui-avatars.com/api/?name=${post.director}`} className="w-16 h-16 rounded-2xl object-cover" />
                    <div>
                      <p className="font-black text-white">{post.director}</p>
                      <p className="text-[9px] font-black uppercase text-slate-500">Principal Director</p>
                    </div>
                  </div>
               </div>
               <div className="space-y-8">
                  <h3 className="text-xl font-black uppercase tracking-widest text-red-500">Music</h3>
                  <div className="group flex items-center gap-5 glass p-6 rounded-3xl border-white/5">
                    <img src={post.musicDirectorImage || `https://ui-avatars.com/api/?name=${post.musicDirector}`} className="w-16 h-16 rounded-2xl object-cover" />
                    <div>
                      <p className="font-black text-white">{post.musicDirector}</p>
                      <p className="text-[9px] font-black uppercase text-slate-500">Music & Score</p>
                    </div>
                  </div>
               </div>
            </div>

            <div className="space-y-12">
              <h3 className="text-xl font-black uppercase tracking-widest text-red-500">The Ensemble</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-10 text-center">
                {(post.castMembers || []).map((m, i) => (
                   <div key={i} className="group space-y-4">
                    <div className="aspect-square rounded-full overflow-hidden glass ring-2 ring-white/5 group-hover:ring-red-600 transition-all duration-500 p-1 mx-auto">
                        <img src={m.image} className="w-full h-full object-cover rounded-full grayscale group-hover:grayscale-0 transition duration-700" />
                    </div>
                    <div>
                      <p className="font-black text-sm text-white">{m.name}</p>
                      <p className="text-[9px] font-bold uppercase tracking-widest text-slate-500 mt-1">{m.role}</p>
                    </div>
                 </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'seasons' && post.seasons && (
          <div className="animate-fade-up space-y-12">
             <h3 className="text-3xl font-black uppercase tracking-tighter text-white">Series Roadmap</h3>
             <div className="grid grid-cols-1 gap-8">
                {post.seasons.map((s, idx) => (
                  <div key={idx} className="glass rounded-[40px] border-white/5 overflow-hidden transition-all duration-500">
                     <button 
                        onClick={() => setExpandedSeason(expandedSeason === s.number ? null : s.number)}
                        className={`w-full p-10 flex flex-col md:flex-row gap-10 items-center text-left hover:bg-white/[0.02] transition-colors ${expandedSeason === s.number ? 'bg-red-600/[0.02]' : ''}`}
                     >
                        <div className="w-24 h-24 bg-red-600 text-white rounded-[32px] flex flex-col items-center justify-center flex-shrink-0 shadow-xl shadow-red-600/20">
                            <p className="text-[10px] font-black uppercase">Season</p>
                            <p className="text-4xl font-black">{s.number}</p>
                        </div>
                        <div className="flex-1 space-y-4">
                            <div className="flex items-center justify-between">
                              <h4 className="text-2xl font-black text-white uppercase tracking-tight">Cycle {s.number} • {s.year}</h4>
                              <div className="flex items-center gap-4">
                                 <span className="glass px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest">{s.episodes} Episodes</span>
                                 {expandedSeason === s.number ? <ChevronUp className="w-6 h-6 text-red-500" /> : <ChevronDown className="w-6 h-6 text-slate-500" />}
                              </div>
                            </div>
                            <p className="text-slate-400 font-medium leading-relaxed italic">"{s.synopsis || 'Technical overview pending.'}"</p>
                        </div>
                     </button>
                     
                     {expandedSeason === s.number && (
                        <div className="bg-black/60 border-t border-white/5 p-10 animate-fade-up">
                           <div className="space-y-0">
                              {s.episodesList && s.episodesList.length > 0 ? (
                                 s.episodesList.map(ep => <EpisodeItem key={ep.id} episode={ep} />)
                              ) : (
                                 <div className="py-12 text-center text-slate-500 italic">
                                    Full episode manifest for Cycle {s.number} is currently being indexed.
                                 </div>
                              )}
                           </div>
                        </div>
                     )}
                  </div>
                ))}
             </div>
          </div>
        )}

        {activeTab === 'audience' && (
          <div className="animate-fade-up space-y-16">
            <div className="glass p-12 rounded-[48px] border border-white/10">
              <h4 className="text-2xl font-black mb-8 text-white tracking-tight">Add to Database Commentary</h4>
              <textarea placeholder="Record your observations..." className="w-full bg-black/40 border border-white/10 rounded-[24px] p-8 min-h-[160px] mb-8 focus:ring-1 ring-red-600 outline-none transition text-white" />
              <button className="bg-red-600 text-white px-12 py-5 rounded-2xl font-black text-[10px] uppercase tracking-widest flex items-center gap-4 hover:scale-105 transition shadow-2xl active:scale-95 shadow-red-600/20">Commit Entry <Send className="w-4 h-4" /></button>
            </div>
          </div>
        )}
      </div>

      {/* Synchronized Discoveries */}
      <div className="pt-32 border-t border-white/5 space-y-12">
        <h3 className="text-3xl font-black tracking-tighter text-white uppercase">Related Entries</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {similarPicks.map(p => (
            <MovieCard key={p.id} post={p} onClick={() => onPostClick(p)} />
          ))}
        </div>
      </div>
    </div>
  );
};
