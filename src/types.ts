export interface MovieInfo {
  rating?: string;
  year?: string;
  genre?: string;
  language?: string;
  quality?: string;
  age?: string;
  description?: string;
}

export interface Episode {
  id: string;
  title: string;
  video: string;
  size?: string;
  thumbnail?: string;
  duration?: number;
  rating?: number;
  year?: string;
}

export interface Season {
  id: string;
  name: string;
  cover?: string;
  episodes: Episode[];
}

export interface MediaItem {
  id: string;
  title: string;
  cover: string;
  video: string;
  videoId?: string;
  trailer?: string;
  trailerId?: string;
  size?: string;
  duration?: number;
  info?: MovieInfo;
  seasons?: Season[];
  thumbnail?: string;
  episodeId?: string;
  episodeTitle?: string;
  episodeThumbnail?: string;
  seasonName?: string;
}

export interface Library {
  movies: MediaItem[];
  series: MediaItem[];
  kids: MediaItem[];
  documentary: MediaItem[];
  islamic: MediaItem[];
}

export interface UserProfile {
  name: string;
  email: string;
  dob?: string;
  age?: number;
}

export interface WatchHistoryItem {
  movie: MediaItem;
  watchedAt: string;
  position: number;
  duration: number;
}

export interface PlayerSettings {
  autoplay: boolean;
  resumeWatching: boolean;
}

