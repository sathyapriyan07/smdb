
import { Language, PostType, Post, UserRole, User, ProductionStatus } from './types';

export const GENRES = [
  'Action', 'Comedy', 'Drama', 'Thriller', 'Horror', 'Romance', 
  'Sci-Fi', 'Mystery', 'Crime', 'Family', 'Social', 'Historical', 'Fantasy', 'Documentary', 'Biography'
];

export const OTT_PLATFORMS = [
  'Netflix', 'Amazon Prime Video', 'Disney+ Hotstar', 'Zee5', 'SonyLIV', 'Simply South', 'ManoramaMAX', 'Aha'
];

// Mapping of user moods to cinematic genres for recommendations
export const MOOD_MAP: Record<string, string[]> = {
  'Feel Good': ['Drama', 'Family', 'Romance', 'Comedy'],
  'Thriller': ['Thriller', 'Crime', 'Mystery'],
  'Romance': ['Romance', 'Drama'],
  'Mass': ['Action', 'Drama', 'Crime'],
  'Family': ['Family', 'Drama', 'Comedy'],
  'Dark': ['Horror', 'Thriller', 'Crime'],
  'Comedy': ['Comedy', 'Family']
};

export const MOCK_USERS: User[] = [
  {
    id: 'user_1',
    name: 'Rahul Kumar',
    email: 'rahul@example.com',
    image: 'https://i.pravatar.cc/150?u=rahul',
    role: UserRole.ADMIN,
    isApproved: true,
    bookmarks: ['post_lokah'],
    likes: []
  },
  {
    id: 'user_2',
    name: 'Anjali Nair',
    email: 'anjali@fan.com',
    image: 'https://i.pravatar.cc/150?u=anjali',
    role: UserRole.USER,
    isApproved: false,
    bookmarks: [],
    likes: []
  }
];

export const MOCK_POSTS: Post[] = [
  {
    id: 'post_lokah',
    title: 'Lokah Chapter 1: Chandra',
    slug: 'lokah-chapter-1-chandra',
    language: Language.MALAYALAM,
    availableLanguages: ['Malayalam', 'Hindi'],
    type: PostType.MOVIE,
    isPublished: true,
    rating: 4.8,
    certification: 'UA16+',
    spoilerFreeSummary: 'Chandra, a young woman grappling with personal struggles, uncovers her hidden powers and steps into a larger destiny.',
    fullContent: `Chandra, a young woman grappling with personal struggles, uncovers her hidden powers and steps into a larger destiny. As dark forces rise, she must embrace her strength and navigate a world that's about to change forever.\n\n[SPOILER]The post-credits scene reveals a connection to ancient guardians.[/SPOILER]\n\n## Cinematic Brilliance\n\nThe visual effects set a new benchmark for regional cinema. Dominic Arun's direction is sharp, and the score by Prashant Pillai elevates every moment.`,
    tags: ['Superhero', 'Mythology', 'Action'],
    genres: ['Action', 'Fantasy'],
    cast: ['Kalyani Priyadarshan', 'Naslen'],
    castMembers: [
      { name: 'Kalyani Priyadarshan', role: 'Chandra', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=256&auto=format&fit=crop' },
      { name: 'Naslen', role: 'Abhi', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=256&auto=format&fit=crop' }
    ],
    director: 'Dominic Arun',
    directorImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=256&auto=format&fit=crop',
    musicDirector: 'Prashant Pillai',
    musicDirectorImage: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=256&auto=format&fit=crop',
    releaseYear: 2024,
    bannerImage: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=1200&auto=format&fit=crop',
    posterImage: 'https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=600&auto=format&fit=crop',
    createdAt: new Date('2024-05-15'),
    updatedAt: new Date('2024-05-15'),
    featured: true,
    viewsCount: 25000,
    likesCount: 4200,
    author: 'Admin',
    readingTime: '5 min',
    ottPlatform: 'Netflix',
    ottUrl: 'https://www.netflix.com',
    budget: '₹40 Crores'
  },
  {
    id: 'post_kerala_crime_files',
    title: 'Kerala Crime Files',
    slug: 'kerala-crime-files-s1',
    language: Language.MALAYALAM,
    type: PostType.SERIES,
    isPublished: true,
    status: ProductionStatus.COMPLETED,
    rating: 4.2,
    certification: 'A',
    spoilerFreeSummary: 'A procedural crime drama following a team of police officers investigating a series of gruesome murders in Kerala.',
    fullContent: `Shiju, Parayil Veedu, Neendakara. This is the only clue the police have to find a murderer. A gripping procedural that stays true to the investigation without falling for melodrama.`,
    tags: ['Crime', 'Investigation', 'Police Procedural'],
    genres: ['Crime', 'Thriller', 'Mystery'],
    cast: ['Lal', 'Aju Varghese'],
    director: 'Ahammed Khabeer',
    musicDirector: 'Hesham Abdul Wahab',
    releaseYear: 2023,
    bannerImage: 'https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?q=80&w=1200&auto=format&fit=crop',
    posterImage: 'https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=600&auto=format&fit=crop',
    createdAt: new Date('2023-06-23'),
    updatedAt: new Date('2023-06-23'),
    featured: false,
    viewsCount: 85000,
    likesCount: 5600,
    author: 'Database Curator',
    readingTime: '4 Seasons',
    ottPlatform: 'Disney+ Hotstar',
    ottUrl: 'https://www.hotstar.com',
    seasons: [
      { 
        number: 1, 
        episodes: 6, 
        year: 2023, 
        synopsis: 'The investigation into the Neendakara murder.',
        episodesList: [
          { id: 'ep1', title: 'The Room No. 204', number: 1, runtime: '32m', airDate: 'June 23, 2023', synopsis: 'A murder in a lodge leads police to a suspect with a very common name.' },
          { id: 'ep2', title: 'Shiju, Parayil Veedu', number: 2, runtime: '35m', airDate: 'June 23, 2023', synopsis: 'The team tracks down the address provided by the suspect.' },
          { id: 'ep3', title: 'The Wedding Album', number: 3, runtime: '30m', airDate: 'June 23, 2023', synopsis: 'A photograph provides a breakthrough in identifying the elusive suspect.' }
        ]
      }
    ]
  }
];

export const MOCK_USER = MOCK_USERS[0];
