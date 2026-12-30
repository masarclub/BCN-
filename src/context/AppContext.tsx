import React, { createContext, useContext, useState, useEffect } from 'react';
import { Library, MediaItem, UserProfile, WatchHistoryItem, PlayerSettings } from '../types';

interface AppContextType {
  library: Library | null;
  loading: boolean;
  favorites: MediaItem[];
  toggleFavorite: (item: MediaItem) => void;
  isFavorite: (id: string) => boolean;
  
  // User Account
  user: UserProfile | null;
  googleUser: any | null;
  updateAccountName: (name: string) => void;
  deleteAccount: () => void;
  logout: () => void;
  login: (name: string, email: string, dob?: string, age?: number) => void;
  checkGoogleAuth: () => Promise<void>;
  loginWithGoogle: () => void;

  // Theme
  theme: 'dark' | 'light';
  toggleTheme: () => void;

  // Watch History
  watchHistory: WatchHistoryItem[];
  addToHistory: (movie: MediaItem, position?: number, duration?: number) => void;
  clearHistory: () => void;
  removeFromHistory: (movieId: string, episodeId?: string) => void;

  // Player Settings
  playerSettings: PlayerSettings;
  updatePlayerSettings: (settings: Partial<PlayerSettings>) => void;

  // Movie Progress
  getMovieProgress: (id: string) => number;
  saveMovieProgress: (id: string, position: number) => void;

  // Movie Playing State
  isPlayingMovie: boolean;
  setIsPlayingMovie: (isPlaying: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [library, setLibrary] = useState<Library | null>(null);
  const [loading, setLoading] = useState(true);
  const [favorites, setFavorites] = useState<MediaItem[]>([]);

  // User State
  const [user, setUser] = useState<UserProfile | null>(() => {
    const stored = localStorage.getItem('bnc_user');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {
        return null;
      }
    }
    return null;
  });

  const [googleUser, setGoogleUser] = useState<any | null>(null);

  const checkGoogleAuth = async () => {
    try {
      const res = await fetch('/api/auth/status');
      if (res.ok) {
        const data = await res.json();
        if (data.authenticated) {
          setGoogleUser(data.user);
          // If the regular user isn't logged in, log them in with Google info
          if (!user) {
            login(data.user.name, data.user.email);
          }
        } else {
          setGoogleUser(null);
        }
      }
    } catch (error) {
      console.error("Failed to check Google auth status", error);
    }
  };

  const loginWithGoogle = () => {
    window.location.href = '/api/auth/google';
  };

  // Theme State
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    const stored = localStorage.getItem('bnc_theme');
    return (stored as 'dark' | 'light') || 'dark';
  });

  // Watch History State
  const [watchHistory, setWatchHistory] = useState<WatchHistoryItem[]>(() => {
    const stored = localStorage.getItem('bnc_history');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {}
    }
    return [];
  });

  // Player Settings
  const [playerSettings, setPlayerSettings] = useState<PlayerSettings>(() => {
    const stored = localStorage.getItem('bnc_player_settings');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {}
    }
    return { autoplay: false, resumeWatching: false };
  });

  // Movie Playback Progress State
  const [movieProgress, setMovieProgress] = useState<Record<string, number>>(() => {
    const stored = localStorage.getItem('bnc_movie_progress');
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch (e) {}
    }
    return {};
  });

  // Movie Playing State
  const [isPlayingMovie, setIsPlayingMovie] = useState(false);

  useEffect(() => {
    // Load favorites from local storage
    const stored = localStorage.getItem('bnc_favorites');
    if (stored) {
      try {
        setFavorites(JSON.parse(stored));
      } catch (e) {}
    }

    // Fetch library from backend
    const fetchLibrary = async () => {
      try {
        const res = await fetch('/api/library');
        if (res.ok) {
          const data = await res.json();
          setLibrary(data);
        }
      } catch (error) {
        console.error("Failed to fetch library", error);
      } finally {
        setLoading(false);
      }
    };
    fetchLibrary();
    checkGoogleAuth();
  }, []);

  const toggleFavorite = (item: MediaItem) => {
    setFavorites(prev => {
      const exists = prev.some(f => f.id === item.id);
      let newFavs;
      if (exists) {
        newFavs = prev.filter(f => f.id !== item.id);
      } else {
        newFavs = [...prev, item];
      }
      localStorage.setItem('bnc_favorites', JSON.stringify(newFavs));
      return newFavs;
    });
  };

  const isFavorite = (id: string) => {
    return favorites.some(f => f.id === id);
  };

  // User actions
  const updateAccountName = (name: string) => {
    setUser(prev => {
      if (!prev) return null;
      const updated = { ...prev, name };
      localStorage.setItem('bnc_user', JSON.stringify(updated));
      localStorage.removeItem('bnc_user_deleted');
      return updated;
    });
  };

  const deleteAccount = () => {
    setUser(null);
    localStorage.removeItem('bnc_user');
    localStorage.setItem('bnc_user_deleted', 'true');
    setFavorites([]);
    localStorage.removeItem('bnc_favorites');
    setWatchHistory([]);
    localStorage.removeItem('bnc_history');
    setMovieProgress({});
    localStorage.removeItem('bnc_movie_progress');
  };

  const logout = async () => {
    setUser(null);
    setGoogleUser(null);
    localStorage.removeItem('bnc_user');
    localStorage.setItem('bnc_user_deleted', 'true');
    try {
      await fetch('/api/auth/logout');
    } catch (e) {}
  };

  const login = (name: string, email: string, dob?: string, age?: number) => {
    const newUser = { name, email, dob, age };
    setUser(newUser);
    localStorage.setItem('bnc_user', JSON.stringify(newUser));
    localStorage.removeItem('bnc_user_deleted');
  };

  // Theme action
  const toggleTheme = () => {
    setTheme(prev => {
      const next = prev === 'dark' ? 'light' : 'dark';
      localStorage.setItem('bnc_theme', next);
      return next;
    });
  };

  // Watch History actions
  const addToHistory = (movie: MediaItem, position = 0, duration = 0) => {
    setWatchHistory(prev => {
      // If the movie has an episodeId, filter by episodeId, otherwise by movie.id
      const historyItemId = movie.episodeId ? `${movie.id}-${movie.episodeId}` : movie.id;
      const filtered = prev.filter(item => {
        const itemId = item.movie.episodeId ? `${item.movie.id}-${item.movie.episodeId}` : item.movie.id;
        return itemId !== historyItemId;
      });
      const newItem: WatchHistoryItem = {
        movie,
        watchedAt: new Date().toISOString(),
        position,
        duration
      };
      const updated = [newItem, ...filtered];
      localStorage.setItem('bnc_history', JSON.stringify(updated));
      return updated;
    });
  };

  const clearHistory = () => {
    setWatchHistory([]);
    localStorage.removeItem('bnc_history');
  };

  const removeFromHistory = (movieId: string, episodeId?: string) => {
    setWatchHistory(prev => {
      const updated = prev.filter(item => {
        if (episodeId) {
          return !(item.movie.id === movieId && item.movie.episodeId === episodeId);
        }
        return item.movie.id !== movieId;
      });
      localStorage.setItem('bnc_history', JSON.stringify(updated));
      return updated;
    });
  };

  // Player settings actions
  const updatePlayerSettings = (settings: Partial<PlayerSettings>) => {
    setPlayerSettings(prev => {
      const updated = { ...prev, ...settings };
      localStorage.setItem('bnc_player_settings', JSON.stringify(updated));
      return updated;
    });
  };

  // Movie Progress actions
  const saveMovieProgress = (id: string, position: number) => {
    setMovieProgress(prev => {
      const updated = { ...prev, [id]: position };
      localStorage.setItem('bnc_movie_progress', JSON.stringify(updated));
      return updated;
    });
  };

  const getMovieProgress = (id: string) => {
    return movieProgress[id] || 0;
  };

  return (
    <AppContext.Provider value={{ 
      library, 
      loading, 
      favorites, 
      toggleFavorite, 
      isFavorite,
      user,
      googleUser,
      updateAccountName,
      deleteAccount,
      logout,
      login,
      checkGoogleAuth,
      loginWithGoogle,
      theme,
      toggleTheme,
      watchHistory,
      addToHistory,
      clearHistory,
      removeFromHistory,
      playerSettings,
      updatePlayerSettings,
      getMovieProgress,
      saveMovieProgress,
      isPlayingMovie,
      setIsPlayingMovie
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};
