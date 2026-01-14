
export enum Language {
  TAMIL = 'Tamil',
  MALAYALAM = 'Malayalam',
  TELUGU = 'Telugu',
  KANNADA = 'Kannada'
}

export enum PostType {
  MOVIE = 'Movie',
  SERIES = 'Series',
  REVIEW = 'Review',
  NEWS = 'News'
}

export enum ProductionStatus {
  ONGOING = 'Ongoing',
  COMPLETED = 'Completed',
  IN_PRODUCTION = 'In Production',
  CANCELED = 'Canceled'
}

export enum UserRole {
  ADMIN = 'ADMIN',
  EDITOR = 'EDITOR',
  USER = 'USER'
}

export interface Episode {
  id: string;
  title: string;
  number: number;
  runtime: string;
  airDate: string;
  synopsis: string;
}

export interface Season {
  number: number;
  episodes: number;
  episodesList?: Episode[];
  year: number;
  synopsis?: string;
}

export interface CastMember {
  name: string;
  role?: string;
  image: string;
}

export interface Post {
  id: string;
  title: string;
  slug: string;
  language: Language;
  availableLanguages?: string[];
  type: PostType;
  status?: ProductionStatus;
  isPublished: boolean;
  rating: number;
  certification: string;
  spoilerFreeSummary: string;
  fullContent: string;
  tags: string[];
  genres: string[];
  cast: string[];
  castMembers?: CastMember[];
  director: string;
  directorImage?: string;
  musicDirector: string;
  musicDirectorImage?: string;
  productionHouse?: string;
  releaseYear: number;
  ottPlatform?: string;
  ottUrl?: string;
  bannerImage: string;
  posterImage?: string;
  createdAt: Date;
  updatedAt: Date;
  featured: boolean;
  viewsCount: number;
  likesCount: number;
  author: string;
  readingTime: string;
  // Database Fields
  seasons?: Season[];
  budget?: string;
  boxOffice?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  image?: string;
  role: UserRole;
  isApproved: boolean;
  bookmarks: string[];
  likes: string[];
}

export interface Comment {
  id: string;
  postId: string;
  userId: string;
  userName: string;
  content: string;
  createdAt: Date;
  isApproved: boolean;
  isReported: boolean;
}

export type Mood = 'Feel Good' | 'Thriller' | 'Romance' | 'Mass' | 'Family' | 'Dark' | 'Comedy';
