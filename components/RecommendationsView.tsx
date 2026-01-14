
import React, { useState } from 'react';
import { Post, Language, Mood } from '../types';
import { MOOD_MAP } from '../constants';
import { Sparkles, BrainCircuit, ArrowRight, Loader2, RefreshCw, Star, ChevronLeft } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

interface RecommendationsViewProps {
  posts: Post[];
  onPostClick: (post: Post) => void;
}

export const RecommendationsView: React.FC<RecommendationsViewProps> = ({ posts, onPostClick }) => {
  const [step, setStep] = useState(1);
  const [mood, setMood] = useState<Mood | null>(null);
  const [language, setLanguage] = useState<Language | null>(null);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState<Post[]>([]);
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  const [useAI, setUseAI] = useState(false);

  const moods: Mood[] = ['Feel Good', 'Thriller', 'Romance', 'Mass', 'Family', 'Dark', 'Comedy'];

  const getRecommendations = async () => {
    setLoading(true);
    setResults([]);
    setAiAnalysis(null);

    const matchingGenres = MOOD_MAP[mood!] || [];
    let filtered = posts.filter(p => p.language === language);
    
    const scored = filtered.map(p => {
      let score = 0;
      if (p.genres.some(g => matchingGenres.includes(g))) score += 5;
      score += p.rating;
      if (p.featured) score += 2;
      return { ...p, score };
    }).sort((a, b) => b.score - a.score);

    setResults(scored.slice(0, 3));

    if (useAI && process.env.API_KEY) {
      try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const prompt = `Explain why these movies: ${scored.slice(0, 3).map(p => p.title).join(', ')} are perfect for someone in a "${mood}" mood looking for ${language} cinema. Keep it conversational and under 100 words.`;
        
        const response = await ai.models.generateContent({
          model: 'gemini-3-flash-preview',
          contents: prompt,
        });
        
        setAiAnalysis(response.text);
      } catch (err) {
        console.error("AI Recommendation failed:", err);
      }
    }

    setTimeout(() => {
      setLoading(false);
      setStep(4);
    }, 1500);
  };

  const reset = () => {
    setStep(1);
    setMood(null);
    setLanguage(null);
    setResults([]);
    setAiAnalysis(null);
  };

  return (
    <div className="max-w-4xl mx-auto min-h-[600px] flex items-center justify-center">
      <div className="w-full glass rounded-[40px] border border-white/5 p-12 relative overflow-hidden">
        {/* Animated Background Element */}
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-red-600/10 blur-[100px] rounded-full"></div>
        <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-zinc-900/40 blur-[100px] rounded-full"></div>

        {step === 1 && (
          <div className="text-center animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="inline-flex p-4 rounded-3xl bg-red-950/30 text-red-600 mb-8">
              <Sparkles className="w-10 h-10" />
            </div>
            <h2 className="text-4xl font-black mb-4 uppercase tracking-tighter text-white">How are you feeling?</h2>
            <p className="text-slate-500 mb-12 text-[10px] font-black uppercase tracking-widest">Choose your mood and we'll find the perfect match.</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {moods.map(m => (
                <button 
                  key={m} 
                  onClick={() => { setMood(m); setStep(2); }}
                  className="px-6 py-4 rounded-2xl bg-black border border-white/10 font-black text-[10px] uppercase tracking-widest hover:border-red-600 hover:text-red-500 transition-all active:scale-95 shadow-sm text-slate-400"
                >
                  {m}
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
            <button onClick={() => setStep(1)} className="absolute top-8 left-8 text-[10px] font-black uppercase tracking-widest flex items-center gap-1 text-slate-400 hover:text-slate-200">
               <ChevronLeft className="w-4 h-4" /> Back
            </button>
            <h2 className="text-4xl font-black mb-12 uppercase tracking-tighter text-white">Preferred Language?</h2>
            <div className="flex flex-col md:flex-row gap-6 justify-center">
              <button 
                onClick={() => { setLanguage(Language.TAMIL); setStep(3); }}
                className="group relative overflow-hidden px-12 py-12 rounded-3xl bg-zinc-950 border border-white/10 text-white font-black text-2xl transition-all hover:scale-105 hover:border-red-600 active:scale-95 shadow-xl"
              >
                <span className="font-tamil block text-4xl mb-2 text-red-600">தமிழ்</span> TAMIL
              </button>
              <button 
                onClick={() => { setLanguage(Language.MALAYALAM); setStep(3); }}
                className="group relative overflow-hidden px-12 py-12 rounded-3xl bg-zinc-950 border border-white/10 text-white font-black text-2xl transition-all hover:scale-105 hover:border-red-600 active:scale-95 shadow-xl"
              >
                <span className="font-malayalam block text-4xl mb-2 text-red-600">മലയാളം</span> MALAYALAM
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="text-center animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="mb-8">
              <h3 className="text-3xl font-black mb-2 uppercase tracking-tighter text-white">Ready to discover?</h3>
              <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest">Selected: <span className="font-bold text-red-600">{language} • {mood}</span></p>
            </div>
            
            <div className="bg-black/40 rounded-3xl p-8 mb-8 border border-white/5">
               <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-red-900/30 text-red-500 rounded-lg">
                      <BrainCircuit className="w-6 h-6" />
                    </div>
                    <div className="text-left">
                       <p className="font-black text-white text-xs uppercase tracking-widest">AI Insights Mode</p>
                       <p className="text-[10px] font-medium text-slate-500">Use Gemini to personalize the results</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" checked={useAI} onChange={() => setUseAI(!useAI)} />
                    <div className="w-11 h-6 bg-zinc-800 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-red-600"></div>
                  </label>
               </div>
               <button 
                onClick={getRecommendations}
                disabled={loading}
                className="w-full bg-red-600 text-white py-5 rounded-[20px] font-black text-[11px] uppercase tracking-[0.2em] flex items-center justify-center gap-3 hover:bg-red-700 transition shadow-xl shadow-red-500/30 disabled:opacity-50"
              >
                {loading ? <Loader2 className="animate-spin" /> : <>Get Recommendations <ArrowRight className="w-4 h-4" /></>}
              </button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="animate-in fade-in zoom-in-95 duration-700">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-black uppercase tracking-tighter text-white">Top Picks for you</h2>
              <button onClick={reset} className="p-2 bg-zinc-900 rounded-xl hover:bg-red-600 hover:text-white transition">
                <RefreshCw className="w-5 h-5" />
              </button>
            </div>

            {aiAnalysis && (
              <div className="mb-10 bg-red-950/10 p-6 rounded-3xl border border-red-900/20">
                <div className="flex items-center gap-2 mb-3 text-red-500">
                  <BrainCircuit className="w-5 h-5" />
                  <span className="text-[9px] font-black uppercase tracking-widest">AI Concierge Insights</span>
                </div>
                <p className="text-slate-300 italic leading-relaxed text-sm">"{aiAnalysis}"</p>
              </div>
            )}

            <div className="grid md:grid-cols-3 gap-6">
               {results.map(post => (
                 <div 
                  key={post.id} 
                  onClick={() => onPostClick(post)}
                  className="bg-black/60 p-4 rounded-[32px] border border-white/5 shadow-sm hover:shadow-xl hover:-translate-y-1 transition duration-300 cursor-pointer group hover:border-red-600/30"
                 >
                   <img src={post.bannerImage} className="w-full aspect-[4/3] object-cover rounded-[24px] mb-4 grayscale group-hover:grayscale-0 transition-all duration-500" />
                   <h4 className="font-black group-hover:text-red-500 transition line-clamp-1 text-white uppercase text-xs tracking-tight">{post.title}</h4>
                   <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-1 text-red-500">
                        <Star className="w-3 h-3 fill-current" />
                        <span className="text-[10px] font-black">{post.rating}</span>
                      </div>
                      <span className="text-[9px] font-black text-slate-500 uppercase tracking-widest">{post.releaseYear}</span>
                   </div>
                 </div>
               ))}
            </div>
            
            {results.length === 0 && (
              <div className="text-center py-12 text-slate-500">
                <p className="text-[10px] font-black uppercase tracking-widest">No perfect match found, but here are some popular ones...</p>
                <button onClick={reset} className="mt-4 font-black text-red-500 underline uppercase tracking-widest text-[9px]">Try different filters</button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
