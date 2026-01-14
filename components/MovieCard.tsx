
import React from 'react';
import { Post } from '../types';
import { Star, PlayCircle, Eye } from 'lucide-react';

interface MovieCardProps {
  post: Post;
  onClick: () => void;
}

export const MovieCard: React.FC<MovieCardProps> = ({ post, onClick }) => {
  return (
    <div 
      className="group cursor-pointer flex flex-col animate-fade-up"
      onClick={onClick}
    >
      <div className="relative aspect-[16/10] rounded-[32px] overflow-hidden bg-zinc-950 mb-6 glass ring-1 ring-white/5 transition-all duration-500 group-hover:ring-red-600/30 group-hover:-translate-y-2 group-hover:shadow-2xl group-hover:shadow-red-600/5">
        <img 
          src={post.bannerImage} 
          alt={post.title} 
          className="w-full h-full object-cover grayscale-[40%] group-hover:grayscale-0 transition duration-700 scale-105 group-hover:scale-110" 
        />
        
        {/* Card Header Labels */}
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          <div className="glass px-3 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest text-white border border-white/10 backdrop-blur-md">
            {post.language}
          </div>
          {post.ottPlatform && (
            <div className="bg-red-600 text-white px-3 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest flex items-center gap-1.5 shadow-lg shadow-red-600/20">
              <PlayCircle className="w-3.5 h-3.5" /> {post.ottPlatform}
            </div>
          )}
        </div>

        {/* Card Bottom Stats */}
        <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
           <div className="glass px-3 py-1.5 rounded-xl text-[9px] font-bold text-white flex items-center gap-2 border border-white/10 backdrop-blur-md">
             <Eye className="w-3.5 h-3.5 text-red-500" /> {post.viewsCount.toLocaleString()}
           </div>
           <div className="bg-white text-black px-3 py-1.5 rounded-xl text-[10px] font-black flex items-center gap-1.5">
             <Star className="w-3.5 h-3.5 fill-black" /> {post.rating.toFixed(1)}
           </div>
        </div>
      </div>
      
      <div className="space-y-2 px-1">
        <p className="text-[10px] font-black text-red-500 uppercase tracking-[0.3em]">
          {post.genres[0]} • {post.readingTime} Read
        </p>
        <h3 className="text-xl md:text-2xl font-black tracking-tight leading-tight text-white group-hover:text-red-500 transition-colors uppercase">
          {post.title}
        </h3>
        <p className="text-sm text-slate-500 line-clamp-2 leading-relaxed font-medium">
          {post.spoilerFreeSummary}
        </p>
      </div>
    </div>
  );
};
