
import React, { useState, useMemo } from 'react';
import { Post, Language, PostType, ProductionStatus, Season, Episode, CastMember } from '../../types';
import { GENRES, OTT_PLATFORMS } from '../../constants';
import { GoogleGenAI } from "@google/genai";
import { db } from '../../db';
import { 
  Plus, 
  Trash2, 
  Edit3,
  Eye, 
  BarChart3, 
  Search, 
  ShieldCheck, 
  Save,
  Type,
  Star,
  Zap,
  Layers,
  Activity,
  Database,
  Upload,
  PlusCircle,
  MinusCircle,
  ChevronRight,
  Monitor,
  Globe,
  DollarSign,
  TrendingUp,
  Image as ImageIcon,
  Clock,
  Calendar,
  Settings2,
  PackagePlus,
  ArrowUpRight,
  Tv,
  ExternalLink,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Sparkles,
  Loader2,
  Film,
  History,
  Sparkle
} from 'lucide-react';

interface AdminViewProps {
  posts: Post[];
  setPosts: React.Dispatch<React.SetStateAction<Post[]>>;
}

type AdminTab = 'analytics' | 'registry' | 'studio' | 'curators';

export const AdminView: React.FC<AdminViewProps> = ({ posts, setPosts }) => {
  const [activeTab, setActiveTab] = useState<AdminTab>('analytics');
  const [editingPost, setEditingPost] = useState<Partial<Post> | null>(null);
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState<PostType | 'All'>('All');
  const [statusMsg, setStatusMsg] = useState<{ type: 'success' | 'error', text: string } | null>(null);
  const [loadingAi, setLoadingAi] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const stats = useMemo(() => ({
    totalViews: posts.reduce((acc, p) => acc + p.viewsCount, 0),
    avgRating: posts.length ? posts.reduce((acc, p) => acc + p.rating, 0) / posts.length : 0,
    malayalamCount: posts.filter(p => p.language === Language.MALAYALAM).length,
    tamilCount: posts.filter(p => p.language === Language.TAMIL).length,
    movies: posts.filter(p => p.type === PostType.MOVIE).length,
    series: posts.filter(p => p.type === PostType.SERIES).length,
    publishedCount: posts.filter(p => p.isPublished).length
  }), [posts]);

  const filteredPosts = useMemo(() => {
    return posts.filter(p => {
      const matchSearch = p.title.toLowerCase().includes(search.toLowerCase());
      const matchType = filterType === 'All' || p.type === filterType;
      return matchSearch && matchType;
    });
  }, [posts, search, filterType]);

  const showStatus = (text: string, type: 'success' | 'error' = 'success') => {
    setStatusMsg({ text, type });
    setTimeout(() => setStatusMsg(null), 3000);
  };

  const startEditing = (post: Post | null) => {
    if (!post) {
      setEditingPost({
        id: `post_${Date.now()}`,
        title: '',
        slug: '',
        language: Language.TAMIL,
        type: PostType.MOVIE,
        status: ProductionStatus.COMPLETED,
        isPublished: true,
        rating: 4.5,
        certification: 'UA',
        spoilerFreeSummary: '',
        fullContent: '',
        tags: [],
        genres: [GENRES[0]],
        cast: [],
        castMembers: [],
        director: '',
        musicDirector: '',
        releaseYear: new Date().getFullYear(),
        bannerImage: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=1200',
        posterImage: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=600',
        createdAt: new Date(),
        updatedAt: new Date(),
        featured: false,
        viewsCount: 0,
        likesCount: 0,
        author: 'Staff Curator',
        readingTime: '5 min',
        seasons: [],
        budget: '',
        boxOffice: ''
      });
    } else {
      setEditingPost({ ...post });
    }
    setActiveTab('studio');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const editLatest = () => {
    if (posts.length === 0) return showStatus('Registry is empty.', 'error');
    const latest = [...posts].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())[0];
    startEditing(latest);
    showStatus(`Editing latest registry: ${latest.title}`);
  };

  const loadTemplate = (type: PostType) => {
    const isMovie = type === PostType.MOVIE;
    setEditingPost({
      id: `post_${Date.now()}`,
      title: isMovie ? 'New Tamil Blockbuster' : 'New Malayalam Saga',
      slug: isMovie ? 'new-tamil-blockbuster' : 'new-malayalam-saga',
      language: isMovie ? Language.TAMIL : Language.MALAYALAM,
      type: type,
      status: isMovie ? ProductionStatus.COMPLETED : ProductionStatus.ONGOING,
      isPublished: true,
      rating: 4.5,
      certification: 'UA',
      spoilerFreeSummary: '',
      fullContent: '',
      tags: isMovie ? ['Action', 'Drama'] : ['Saga', 'Thriller'],
      genres: isMovie ? ['Action'] : ['Drama'],
      cast: [],
      castMembers: [],
      director: '',
      musicDirector: '',
      releaseYear: new Date().getFullYear(),
      bannerImage: isMovie ? 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=1200' : 'https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?q=80&w=1200',
      posterImage: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=600',
      createdAt: new Date(),
      updatedAt: new Date(),
      featured: false,
      viewsCount: 0,
      likesCount: 0,
      author: 'Staff Curator',
      readingTime: isMovie ? '5 min' : 'Season 1',
      seasons: !isMovie ? [{ number: 1, episodes: 0, year: 2024, synopsis: 'The opening cycle.', episodesList: [] }] : [],
      budget: '',
      boxOffice: ''
    });
    showStatus(`${type} template initialized.`);
  };

  const generateAiContent = async () => {
    if (!editingPost?.title) return showStatus('Title is required for AI synthesis.', 'error');
    setLoadingAi(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: `Generate a short spoiler-free summary (max 30 words) and a detailed critical review (min 100 words) for the ${editingPost.language} ${editingPost.type} titled "${editingPost.title}". Use professional film critic tone. Return ONLY as JSON with keys "summary" and "review".`,
        config: { responseMimeType: "application/json" }
      });
      const data = JSON.parse(response.text);
      setEditingPost(prev => ({
        ...prev,
        spoilerFreeSummary: data.summary,
        fullContent: data.review
      }));
      showStatus("AI content synthesized successfully.");
    } catch (err) {
      showStatus("AI connection failed. Ensure API key is valid.", "error");
    } finally {
      setLoadingAi(false);
    }
  };

  const savePost = async () => {
    if (!editingPost?.title) return showStatus('Identification Error: Title is mandatory.', 'error');
    if (!editingPost?.slug) return showStatus('Registry Error: Slug is mandatory.', 'error');

    setIsSaving(true);
    try {
      const postToSave = { ...editingPost, updatedAt: new Date() } as Post;
      
      // Persist to IndexedDB
      await db.savePost(postToSave);
      
      // Update local state
      setPosts(prev => {
        const exists = prev.find(p => p.id === editingPost.id);
        if (exists) return prev.map(p => p.id === editingPost.id ? postToSave : p);
        return [postToSave, ...prev];
      });
      
      showStatus(`Registry entry committed to local database.`);
      setEditingPost(null);
      setActiveTab('registry');
    } catch (err) {
      showStatus('Database Error: Failed to commit entry.', 'error');
    } finally {
      setIsSaving(false);
    }
  };

  const deletePost = async (id: string) => {
    if (confirm('Permanently remove this entry from the database? This action is irreversible.')) {
      try {
        await db.deletePost(id);
        setPosts(prev => prev.filter(p => p.id !== id));
        showStatus('Entry purged from local database.', 'success');
      } catch (err) {
        showStatus('Database Error: Failed to delete entry.', 'error');
      }
    }
  };

  const addCastMember = () => {
    const newMember: CastMember = { name: '', role: '', image: 'https://i.pravatar.cc/150' };
    setEditingPost(prev => ({
      ...prev,
      castMembers: [...(prev?.castMembers || []), newMember]
    }));
  };

  const updateCastMember = (index: number, field: keyof CastMember, value: string) => {
    const members = [...(editingPost?.castMembers || [])];
    members[index] = { ...members[index], [field]: value };
    setEditingPost(prev => ({ ...prev, castMembers: members }));
  };

  const removeCastMember = (index: number) => {
    const members = [...(editingPost?.castMembers || [])];
    members.splice(index, 1);
    setEditingPost(prev => ({ ...prev, castMembers: members }));
  };

  return (
    <div className="space-y-12 animate-fade-up">
      {/* Status Toasts */}
      {statusMsg && (
        <div className={`fixed top-24 right-6 z-[100] px-6 py-4 rounded-2xl flex items-center gap-4 animate-fade-up border shadow-2xl backdrop-blur-xl ${
          statusMsg.type === 'success' ? 'bg-green-600/10 border-green-600/20 text-green-500' : 'bg-red-600/10 border-red-600/20 text-red-500'
        }`}>
          {statusMsg.type === 'success' ? <CheckCircle2 className="w-5 h-5" /> : <AlertTriangle className="w-5 h-5" />}
          <span className="text-xs font-black uppercase tracking-widest">{statusMsg.text}</span>
        </div>
      )}

      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-white/5 pb-10">
        <div className="space-y-3">
          <h1 className="text-4xl md:text-7xl font-black tracking-tighter uppercase leading-none">The Curator</h1>
          <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em] flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-red-600" /> Platform Orchestration Terminal
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4">
           <button 
            onClick={editLatest} 
            className="bg-white/5 text-slate-400 border border-white/10 px-6 py-4 rounded-2xl font-black text-[9px] uppercase tracking-widest flex items-center gap-3 hover:bg-white/10 transition-all"
          >
            <History className="w-4 h-4" /> Edit Most Recent
          </button>
           <button 
            onClick={() => startEditing(null)} 
            className="bg-red-600 text-white px-10 py-5 rounded-[24px] font-black text-[11px] uppercase tracking-widest flex items-center justify-center gap-3 shadow-2xl shadow-red-600/30 hover:scale-105 active:scale-95 transition-all"
          >
            <Plus className="w-5 h-5" /> Initialize Entry
          </button>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex gap-2 p-1.5 bg-white/5 rounded-[24px] w-fit border border-white/5 sticky top-24 z-50 backdrop-blur-xl">
        {[
          { id: 'analytics', label: 'Insights', icon: BarChart3 },
          { id: 'registry', label: 'Registry', icon: Database },
          { id: 'studio', label: editingPost ? `Studio: ${editingPost.title || 'New Entry'}` : 'Studio', icon: Settings2 },
          { id: 'curators', label: 'Curators', icon: ShieldCheck }
        ].map(t => (
          <button 
            key={t.id} 
            onClick={() => setActiveTab(t.id as AdminTab)} 
            className={`px-8 py-3 rounded-[18px] text-[10px] font-black uppercase tracking-widest transition-all flex items-center gap-3 ${activeTab === t.id ? 'bg-zinc-800 text-red-500 shadow-xl border border-white/5' : 'text-slate-500 hover:text-white'}`}
          >
            <t.icon className={`w-4 h-4 ${activeTab === t.id ? 'text-red-600' : ''}`} /> {t.label}
          </button>
        ))}
      </div>

      {/* Tab: Analytics */}
      {activeTab === 'analytics' && (
        <div className="space-y-12 animate-fade-up">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="glass p-10 rounded-[40px] border-white/5 space-y-6 group hover:border-red-600/30 transition-colors">
              <div className="flex items-center justify-between">
                <div className="p-4 bg-red-600/10 rounded-2xl"><Eye className="w-8 h-8 text-red-600" /></div>
                <TrendingUp className="w-6 h-6 text-green-500" />
              </div>
              <div>
                <p className="text-[10px] font-black uppercase text-slate-500 tracking-[0.3em]">Total Transmissions</p>
                <h4 className="text-4xl font-black text-white mt-2">{stats.totalViews.toLocaleString()}</h4>
              </div>
            </div>
            <div className="glass p-10 rounded-[40px] border-white/5 space-y-6 group hover:border-red-600/30 transition-colors">
              <div className="flex items-center justify-between">
                <div className="p-4 bg-red-600/10 rounded-2xl"><Star className="w-8 h-8 text-red-600" /></div>
                <Activity className="w-6 h-6 text-yellow-500" />
              </div>
              <div>
                <p className="text-[10px] font-black uppercase text-slate-500 tracking-[0.3em]">Critique Accuracy</p>
                <h4 className="text-4xl font-black text-white mt-2">{stats.avgRating.toFixed(2)} ★</h4>
              </div>
            </div>
            <div className="glass p-10 rounded-[40px] border-white/5 space-y-6 group hover:border-red-600/30 transition-colors">
              <div className="flex items-center justify-between">
                <div className="p-4 bg-red-600/10 rounded-2xl"><Database className="w-8 h-8 text-red-600" /></div>
                <CheckCircle2 className="w-6 h-6 text-green-500" />
              </div>
              <div>
                <p className="text-[10px] font-black uppercase text-slate-500 tracking-[0.3em]">Synced Entries</p>
                <h4 className="text-4xl font-black text-white mt-2">{posts.length}</h4>
              </div>
            </div>
          </div>

          <section className="glass p-12 rounded-[48px] border-white/5">
             <h3 className="text-xl font-black text-white uppercase tracking-tight mb-8">Recently Indexed</h3>
             <div className="space-y-4">
                {posts.slice(0, 5).map(p => (
                   <div key={p.id} className="flex items-center justify-between p-6 bg-black/40 rounded-3xl border border-white/5 group hover:border-red-600/20 transition-all">
                      <div className="flex items-center gap-6">
                         <img src={p.posterImage} className="w-12 h-16 rounded-xl object-cover" />
                         <div>
                            <p className="font-bold text-white uppercase text-sm">{p.title}</p>
                            <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest mt-1">{p.type} • {p.language}</p>
                         </div>
                      </div>
                      <button onClick={() => startEditing(p)} className="p-3 glass rounded-xl text-slate-400 hover:text-red-500 transition"><ChevronRight className="w-5 h-5" /></button>
                   </div>
                ))}
             </div>
          </section>
        </div>
      )}

      {/* Tab: Registry */}
      {activeTab === 'registry' && (
        <div className="space-y-10 animate-fade-up">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="relative flex-1 group">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500 group-focus-within:text-red-500 transition-colors" />
              <input 
                type="text" 
                placeholder="Query Registry..." 
                value={search} 
                onChange={(e) => setSearch(e.target.value)} 
                className="w-full bg-white/5 border border-white/10 rounded-[28px] py-6 pl-16 pr-8 text-sm font-bold outline-none focus:ring-1 ring-red-600 transition-all text-white" 
              />
            </div>
          </div>

          <div className="overflow-hidden rounded-[40px] border border-white/5 bg-black/40 shadow-2xl">
            <table className="w-full text-left">
              <thead className="bg-white/5 text-[10px] font-black uppercase tracking-[0.3em] text-slate-500">
                <tr>
                  <th className="px-10 py-7">Registry Entity</th>
                  <th className="px-10 py-7">Status</th>
                  <th className="px-10 py-7 text-right">Directives</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredPosts.map(post => (
                  <tr key={post.id} className="group hover:bg-red-600/[0.03] transition-colors">
                    <td className="px-10 py-7">
                      <div className="flex items-center gap-5">
                        <img src={post.posterImage || post.bannerImage} className="w-14 h-14 rounded-2xl object-cover grayscale group-hover:grayscale-0 transition-all duration-500 border border-white/5" />
                        <div>
                          <p className="font-black text-base tracking-tight text-white uppercase">{post.title}</p>
                          <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mt-1">{post.language} • {post.releaseYear} • {post.type}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-10 py-7">
                       <span className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest ${post.isPublished ? 'bg-green-600/10 text-green-500 border border-green-600/20' : 'bg-yellow-600/10 text-yellow-500 border border-yellow-600/20'}`}>
                          {post.isPublished ? 'Published' : 'Draft'}
                       </span>
                    </td>
                    <td className="px-10 py-7 text-right">
                      <div className="flex items-center justify-end gap-3">
                        <button onClick={() => startEditing(post)} className="p-4 bg-white/5 text-slate-500 hover:text-red-500 hover:bg-red-500/10 rounded-2xl transition-all"><Edit3 className="w-5 h-5" /></button>
                        <button onClick={() => deletePost(post.id)} className="p-4 bg-white/5 text-slate-500 hover:text-red-700 hover:bg-red-900/10 rounded-2xl transition-all"><Trash2 className="w-5 h-5" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab: Studio (Form) */}
      {activeTab === 'studio' && (
        !editingPost ? (
          <div className="flex flex-col items-center justify-center py-32 text-center animate-fade-up">
            <div className="w-24 h-24 bg-white/5 rounded-[40px] flex items-center justify-center mb-10 border border-white/10">
              <PackagePlus className="w-10 h-10 text-slate-600" />
            </div>
            <h2 className="text-4xl font-black mb-12 uppercase tracking-tighter">Studio Orchestrator</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl w-full px-6">
               <button 
                onClick={() => loadTemplate(PostType.MOVIE)}
                className="group flex flex-col items-center p-12 bg-white/5 border border-white/10 rounded-[48px] hover:border-red-600/50 transition-all hover:bg-red-600/5"
              >
                <Film className="w-12 h-12 text-slate-600 group-hover:text-red-600 transition-colors mb-4" />
                <span className="text-[10px] font-black uppercase tracking-widest mb-1 text-slate-500">Tamil Blockbuster</span>
                <span className="text-xl font-black text-white">Movie Template</span>
              </button>
              <button 
                onClick={() => loadTemplate(PostType.SERIES)}
                className="group flex flex-col items-center p-12 bg-white/5 border border-white/10 rounded-[48px] hover:border-red-600/50 transition-all hover:bg-red-600/5"
              >
                <Tv className="w-12 h-12 text-slate-600 group-hover:text-red-600 transition-colors mb-4" />
                <span className="text-[10px] font-black uppercase tracking-widest mb-1 text-slate-500">Malayalam Saga</span>
                <span className="text-xl font-black text-white">Series Template</span>
              </button>
            </div>

            <button 
              onClick={() => startEditing(null)}
              className="mt-12 text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 hover:text-white transition"
            >
              Start from Empty Canvas
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 pb-20 animate-in fade-in zoom-in-95 duration-500">
            <div className="lg:col-span-8 space-y-16">
              {/* Identity & Content */}
              <section className="space-y-8 glass p-10 rounded-[40px] border-white/5">
                <div className="flex items-center justify-between">
                  <h3 className="text-xs font-black uppercase tracking-[0.3em] text-red-500 flex items-center gap-3">
                    <Type className="w-4 h-4" /> Editorial Core
                  </h3>
                  <button 
                    onClick={generateAiContent}
                    disabled={loadingAi}
                    className="flex items-center gap-2 px-5 py-2.5 bg-red-600/10 text-red-500 rounded-xl text-[9px] font-black uppercase tracking-widest hover:bg-red-600 hover:text-white transition-all disabled:opacity-50"
                  >
                    {loadingAi ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkle className="w-3.5 h-3.5" />}
                    Gemini Smart-Synthesis
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase text-slate-500">Cinematic Title</label>
                    <input 
                      value={editingPost.title} 
                      onChange={e => setEditingPost({...editingPost, title: e.target.value})} 
                      className="w-full bg-black/40 border border-white/10 rounded-2xl p-5 text-sm font-bold focus:ring-1 ring-red-600 outline-none text-white" 
                      placeholder="e.g. Maharaja"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-black uppercase text-slate-500">Registry Slug (Identifier)</label>
                    <input 
                      value={editingPost.slug} 
                      onChange={e => setEditingPost({...editingPost, slug: e.target.value.toLowerCase().replace(/\s+/g, '-')})} 
                      className="w-full bg-black/40 border border-white/10 rounded-2xl p-5 text-sm focus:ring-1 ring-red-600 outline-none text-white font-mono" 
                      placeholder="maharaja-2024"
                    />
                  </div>
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase text-slate-500">Spoiler-Free Critique Hook</label>
                  <textarea 
                    value={editingPost.spoilerFreeSummary} 
                    onChange={e => setEditingPost({...editingPost, spoilerFreeSummary: e.target.value})} 
                    className="w-full bg-black/40 border border-white/10 rounded-2xl p-5 text-sm h-32 focus:ring-1 ring-red-600 outline-none text-white resize-none" 
                    placeholder="Brief high-impact summary for index cards..."
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase text-slate-500">Critical Analysis (Markdown Support)</label>
                  <textarea 
                    value={editingPost.fullContent} 
                    onChange={e => setEditingPost({...editingPost, fullContent: e.target.value})} 
                    className="w-full bg-black/40 border border-white/10 rounded-2xl p-5 text-sm h-64 focus:ring-1 ring-red-600 outline-none text-white resize-none font-medium" 
                    placeholder="Deep analysis. Use [SPOILER]text[/SPOILER] for plot twists."
                  />
                </div>
              </section>

              {/* Media Pipeline */}
              <section className="space-y-8 glass p-10 rounded-[40px] border-white/5">
                <h3 className="text-xs font-black uppercase tracking-[0.3em] text-red-500 flex items-center gap-3">
                  <Upload className="w-4 h-4" /> Media Assets
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-4">
                    <label className="text-[10px] font-black uppercase text-slate-500">Banner Asset (16:9)</label>
                    <div className="relative group overflow-hidden rounded-[24px] border border-white/10 bg-black/40 aspect-video">
                      {editingPost.bannerImage ? (
                        <img src={editingPost.bannerImage} className="w-full h-full object-cover group-hover:scale-105 transition duration-700" alt="Banner Preview" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center"><ImageIcon className="w-12 h-12 text-slate-800" /></div>
                      )}
                      <div className="absolute inset-x-0 bottom-0 p-4 bg-black/80 backdrop-blur-md">
                        <input 
                          type="text" 
                          value={editingPost.bannerImage}
                          onChange={e => setEditingPost({...editingPost, bannerImage: e.target.value})}
                          className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-[10px] text-white outline-none"
                          placeholder="Paste Direct Image URL..."
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </div>

            {/* Sidebar Directives */}
            <aside className="lg:col-span-4 space-y-12">
              <section className="glass p-8 rounded-[40px] border-white/5 space-y-8 sticky top-32">
                <h3 className="text-[10px] font-black uppercase tracking-widest text-red-500 flex items-center gap-3">
                  <Zap className="w-4 h-4" /> Core Directives
                </h3>
                
                <div className="space-y-6">
                   <div className="flex items-center justify-between glass p-4 rounded-2xl border-white/10">
                      <span className="text-[10px] font-black uppercase text-slate-400">Publish Status</span>
                      <button 
                        onClick={() => setEditingPost({...editingPost, isPublished: !editingPost.isPublished})}
                        className={`px-6 py-2 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${editingPost.isPublished ? 'bg-green-600 text-white shadow-lg shadow-green-600/20' : 'bg-white/10 text-slate-500'}`}
                      >
                        {editingPost.isPublished ? 'Live' : 'Draft'}
                      </button>
                   </div>
                </div>

                <div className="space-y-4 pt-4 border-t border-white/5">
                  <button 
                    onClick={savePost} 
                    disabled={isSaving}
                    className="w-full py-5 rounded-2xl bg-red-600 text-white font-black text-xs uppercase tracking-widest flex items-center justify-center gap-3 shadow-xl shadow-red-600/20 hover:scale-105 transition active:scale-95 disabled:opacity-50"
                  >
                    {isSaving ? <Loader2 className="w-5 h-5 animate-spin" /> : <Save className="w-5 h-5" />}
                    Commit Registry
                  </button>
                  <button onClick={() => { setEditingPost(null); setActiveTab('registry'); }} className="w-full py-5 rounded-2xl bg-white/5 text-slate-400 font-black text-xs uppercase tracking-widest border border-white/5 hover:bg-white/10 transition">
                    Discard Modeler
                  </button>
                </div>

                <div className="space-y-8 pt-8">
                  <h3 className="text-[10px] font-black uppercase tracking-widest text-red-500 flex items-center gap-3">
                    <Globe className="w-4 h-4" /> Technical Parameters
                  </h3>
                  <div className="space-y-6">
                    <div className="space-y-3">
                      <label className="text-[9px] font-black uppercase text-slate-500">Language Modality</label>
                      <select value={editingPost.language} onChange={e => setEditingPost({...editingPost, language: e.target.value as any})} className="w-full bg-black/40 border border-white/10 rounded-xl p-4 text-xs font-bold text-white outline-none">
                        <option value={Language.TAMIL}>Tamil Cinema</option>
                        <option value={Language.MALAYALAM}>Malayalam Cinema</option>
                      </select>
                    </div>
                    <div className="space-y-3">
                      <label className="text-[9px] font-black uppercase text-slate-500">Format Modality</label>
                      <select value={editingPost.type} onChange={e => setEditingPost({...editingPost, type: e.target.value as any})} className="w-full bg-black/40 border border-white/10 rounded-xl p-4 text-xs font-bold text-white outline-none">
                        <option value={PostType.MOVIE}>Feature Movie</option>
                        <option value={PostType.SERIES}>Digital Series</option>
                      </select>
                    </div>
                  </div>
                </div>
              </section>
            </aside>
          </div>
        )
      )}
    </div>
  );
};
