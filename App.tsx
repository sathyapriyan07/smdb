
import React, { useState, useMemo, useEffect } from 'react';
import { Layout } from './components/Layout';
import { HomeView } from './components/HomeView';
import { PostView } from './components/PostView';
import { AdminView } from './components/Admin/AdminView';
import { LoginView } from './components/LoginView';
import { WatchlistView } from './components/WatchlistView';
import { BrowseView } from './components/BrowseView';
import { RecommendationsView } from './components/RecommendationsView';
import { MOCK_POSTS, MOCK_USERS } from './constants';
import { Post, User, UserRole } from './types';
import { db } from './db';
import { ShieldAlert, ArrowLeft, Loader2 } from 'lucide-react';

const App: React.FC = () => {
  const [currentRoute, setCurrentRoute] = useState<'home' | 'post' | 'admin' | 'login' | 'watchlist' | 'browse' | 'recommendations'>('home');
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [posts, setPosts] = useState<Post[]>([]);
  const [isDbLoading, setIsDbLoading] = useState(true);

  // Initialize DB and Seed
  useEffect(() => {
    const initApp = async () => {
      try {
        await db.init();
        
        // Check for existing user in session
        const savedUser = localStorage.getItem('whatthefish_user');
        if (savedUser) {
          const parsed = JSON.parse(savedUser);
          const freshUser = await db.getUser(parsed.id);
          if (freshUser) setCurrentUser(freshUser);
        }

        // Load Posts
        const storedPosts = await db.getAllPosts();
        if (storedPosts.length === 0) {
          // Seed the database if empty
          for (const p of MOCK_POSTS) {
            await db.savePost(p);
          }
          setPosts(MOCK_POSTS);
        } else {
          setPosts(storedPosts);
        }
      } catch (err) {
        console.error("Database failed to initialize:", err);
        // Fallback to mocks if DB fails
        setPosts(MOCK_POSTS);
      } finally {
        setIsDbLoading(false);
      }
    };
    initApp();
  }, []);

  // Sync session user to DB when bookmarks or likes change
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('whatthefish_user', JSON.stringify(currentUser));
      db.saveUser(currentUser);
    } else {
      localStorage.removeItem('whatthefish_user');
    }
  }, [currentUser]);

  const navigateTo = (route: any, post?: Post) => {
    setCurrentRoute(route);
    if (post) setSelectedPost(post);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredPosts = useMemo(() => {
    if (!searchQuery) return posts;
    return posts.filter(p => 
      p.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
      p.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase())) ||
      p.director.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [posts, searchQuery]);

  const toggleBookmark = (postId: string) => {
    if (!currentUser) {
      navigateTo('login');
      return;
    }
    const isBookmarked = currentUser.bookmarks.includes(postId);
    const newBookmarks = isBookmarked 
      ? currentUser.bookmarks.filter(id => id !== postId)
      : [...currentUser.bookmarks, postId];
    
    setCurrentUser({ ...currentUser, bookmarks: newBookmarks });
  };

  const canAccessAdmin = currentUser?.role === UserRole.ADMIN || (currentUser?.role === UserRole.EDITOR && currentUser?.isApproved);

  if (isDbLoading) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center gap-6">
        <div className="relative">
          <Loader2 className="w-12 h-12 text-red-600 animate-spin" />
          <div className="absolute inset-0 bg-red-600/20 blur-xl animate-pulse"></div>
        </div>
        <p className="text-[10px] font-black uppercase tracking-[0.5em] text-red-500">Initializing Registry Engine</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Layout 
        currentUser={currentUser} 
        onNavigate={navigateTo} 
        onSearch={setSearchQuery}
        currentRoute={currentRoute}
        onLogout={() => { setCurrentUser(null); navigateTo('home'); }}
      >
        {currentRoute === 'home' && (
          <HomeView posts={posts} onPostClick={(p) => navigateTo('post', p)} />
        )}

        {currentRoute === 'browse' && (
          <BrowseView posts={filteredPosts} onPostClick={(p) => navigateTo('post', p)} />
        )}
        
        {currentRoute === 'recommendations' && (
          <RecommendationsView posts={posts} onPostClick={(p) => navigateTo('post', p)} />
        )}

        {currentRoute === 'post' && selectedPost && (
          <PostView 
            post={selectedPost} 
            posts={posts} 
            user={currentUser}
            onPostClick={(p) => navigateTo('post', p)}
            onToggleBookmark={toggleBookmark}
          />
        )}

        {currentRoute === 'watchlist' && (
          currentUser ? (
            <WatchlistView 
              posts={posts.filter(p => currentUser.bookmarks.includes(p.id))} 
              onPostClick={(p) => navigateTo('post', p)}
              onNavigate={navigateTo}
            />
          ) : (
            <LoginView onLogin={(user) => { setCurrentUser(user); navigateTo('watchlist'); }} />
          )
        )}

        {currentRoute === 'admin' && (
          canAccessAdmin ? (
            <AdminView posts={posts} setPosts={setPosts} />
          ) : (
            <div className="min-h-[70vh] flex flex-col items-center justify-center text-center animate-fade-up px-6">
              <div className="w-24 h-24 bg-red-600/10 rounded-full flex items-center justify-center mb-8 border border-red-600/20">
                <ShieldAlert className="w-12 h-12 text-red-600" />
              </div>
              <h2 className="text-4xl font-extrabold tracking-tighter mb-4 uppercase">Restricted Domain</h2>
              <p className="text-slate-500 max-w-md mb-12 font-medium leading-relaxed">
                Platform Orchestration tools are reserved for authorized Curators and Administrators. 
              </p>
              <button 
                onClick={() => navigateTo('home')}
                className="flex items-center gap-2 text-xs font-black bg-white text-slate-900 px-10 py-5 rounded-2xl hover:opacity-90 transition shadow-xl uppercase tracking-widest"
              >
                <ArrowLeft className="w-4 h-4" /> Exit to Safety
              </button>
            </div>
          )
        )}

        {currentRoute === 'login' && (
          <LoginView onLogin={(user) => { setCurrentUser(user); navigateTo('home'); }} />
        )}
      </Layout>
    </div>
  );
};

export default App;
