import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Download, Heart, ArrowRight, Star, Calendar, Globe, Shield, X, Clock, Film, Clapperboard, Database, Tv, Loader2, MessageSquare, Send, RefreshCw, CheckCircle2, MoreVertical, CornerDownLeft, Baby, Chrome } from 'lucide-react';
import { useAppContext } from '../context/AppContext';
import CustomVideoPlayer from '../components/CustomVideoPlayer';

const formatDuration = (sec?: number) => {
  if (!sec) return "";
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = Math.floor(sec % 60);
  if (h > 0) {
    return `${h}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  }
  return `${m}:${s.toString().padStart(2, '0')}`;
};

export default function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { 
    library, favorites, toggleFavorite, isFavorite,
    playerSettings, getMovieProgress, saveMovieProgress, addToHistory, theme, user,
    setIsPlayingMovie, googleUser, loginWithGoogle
  } = useAppContext();
  
  const isDark = theme === 'dark';
  
  const [isPlaying, setIsPlaying] = useState(false);
  
  useEffect(() => {
    setIsPlayingMovie(isPlaying);
  }, [isPlaying, setIsPlayingMovie]);
  const [playingTrailer, setPlayingTrailer] = useState(false);
  const [showDownloadModal, setShowDownloadModal] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const [duration, setDuration] = useState<string | null>(null);
  const location = useLocation();

  const [showComments, setShowComments] = useState(false);
  const [comments, setComments] = useState<any[]>([]);
  const [newComment, setNewComment] = useState('');
  const [isRefreshingComments, setIsRefreshingComments] = useState(false);
  const [replyInputs, setReplyInputs] = useState<Record<string, string>>({});
  const [expandedReplies, setExpandedReplies] = useState<Record<string, boolean>>({});

  const fetchComments = async () => {
    if (!id) return;
    try {
      setIsRefreshingComments(true);
      const res = await fetch(`/api/comments/${id}`);
      if (res.ok) {
        const data = await res.json();
        setComments(data.comments || []);
      }
    } catch (error) {
      console.error("Failed to fetch comments", error);
    } finally {
      setIsRefreshingComments(false);
    }
  };

  useEffect(() => {
    fetchComments();
    const interval = setInterval(fetchComments, 12000); // Poll comments every 12s
    return () => clearInterval(interval);
  }, [id]);

  const handleAddComment = async () => {
    if (!newComment.trim() || !id) return;
    
    const commentText = newComment.trim();
    setNewComment('');
    
    const authorName = googleUser?.name || user?.name || 'مستخدم BCN+';
    const authorPhoto = googleUser?.picture || '';
    
    const optimisticComment = {
      id: 'optimistic_' + Date.now(),
      content: commentText,
      author: {
        displayName: authorName,
        photoLink: authorPhoto
      },
      createdTime: new Date().toISOString(),
      resolved: false,
      replies: []
    };
    
    setComments(prev => [optimisticComment, ...prev]);

    try {
      const res = await fetch(`/api/comments/${id}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          content: commentText,
          authorName: authorName
        })
      });

      if (res.ok) {
        const data = await res.json();
        setComments(prev => prev.map(c => c.id === optimisticComment.id ? data.comment : c));
      }
    } catch (error) {
      console.error("Failed to post comment", error);
    }
  };

  const handleAddReply = async (commentId: string) => {
    const replyText = replyInputs[commentId]?.trim();
    if (!replyText || !id) return;

    // Clear input
    setReplyInputs(prev => ({ ...prev, [commentId]: '' }));

    const authorName = googleUser?.name || user?.name || 'مستخدم BCN+';
    const authorPhoto = googleUser?.picture || '';

    const optimisticReply = {
      id: 'optimistic_reply_' + Date.now(),
      content: replyText,
      author: {
        displayName: authorName,
        photoLink: authorPhoto
      },
      createdTime: new Date().toISOString()
    };

    // Add optimistically
    setComments(prev => prev.map(c => {
      if (c.id === commentId) {
        return {
          ...c,
          replies: [...(c.replies || []), optimisticReply]
        };
      }
      return c;
    }));

    // Ensure replies are expanded to see the optimistic reply
    setExpandedReplies(prev => ({ ...prev, [commentId]: true }));

    try {
      const res = await fetch(`/api/comments/${id}/${commentId}/replies`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          content: replyText,
          authorName: user?.name || 'مستخدم BCN+'
        })
      });

      if (res.ok) {
        const data = await res.json();
        setComments(prev => prev.map(c => {
          if (c.id === commentId) {
            return {
              ...c,
              replies: (c.replies || []).map(r => r.id === optimisticReply.id ? data.reply : r)
            };
          }
          return c;
        }));
      }
    } catch (error) {
      console.error("Failed to post reply", error);
    }
  };

  const handleDownload = (e: React.MouseEvent) => {
    e.preventDefault();
    if (isDownloading || !movie) return;
    setIsDownloading(true);

    const downloadSrc = activeEpisode ? activeEpisode.video : movie.video;
    const downloadName = activeEpisode ? `${movie.title} - ${activeEpisode.title}.mp4` : `${movie.title}.mp4`;

    // Simulate preparation until download starts
    setTimeout(() => {
      setIsDownloading(false);
      
      // Start the actual download programmatically
      const link = document.createElement('a');
      link.href = downloadSrc;
      link.download = downloadName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }, 2500);
  };
  
  // Find movie
  let movie = null;
  let isKidsMovie = false;
  if (library) {
    const all = [...library.movies, ...library.series, ...library.kids, ...library.documentary, ...library.islamic];
    movie = all.find(m => m.id === id);
    isKidsMovie = library.kids?.some(m => m.id === id) || false;
  }

  const [activeEpisode, setActiveEpisode] = useState<any>(null);
  const [selectedSeasonIdx, setSelectedSeasonIdx] = useState(0);

  useEffect(() => {
    if (movie?.seasons && movie.seasons.length > 0) {
      const searchParams = new URLSearchParams(location.search);
      const urlEpisodeId = searchParams.get('episodeId');
      
      let foundEpisode = null;
      let foundSeasonIdx = 0;
      
      if (urlEpisodeId) {
        for (let sIdx = 0; sIdx < movie.seasons.length; sIdx++) {
          const ep = movie.seasons[sIdx].episodes.find(e => e.id === urlEpisodeId);
          if (ep) {
            foundEpisode = ep;
            foundSeasonIdx = sIdx;
            break;
          }
        }
      }
      
      if (foundEpisode) {
        setSelectedSeasonIdx(foundSeasonIdx);
        setActiveEpisode(foundEpisode);
      } else {
        setSelectedSeasonIdx(0);
        if (movie.seasons[0]?.episodes?.length > 0) {
          setActiveEpisode(movie.seasons[0].episodes[0]);
        } else {
          setActiveEpisode(null);
        }
      }
    } else {
      setActiveEpisode(null);
    }
  }, [movie, location.search]);

  const currentPlaySrc = (movie?.seasons && movie.seasons.length > 0)
    ? (playingTrailer ? movie.trailer : (activeEpisode ? activeEpisode.video : movie.video))
    : (playingTrailer ? movie.trailer : movie.video);
  
  const currentPlayId = (movie?.seasons && movie.seasons.length > 0)
    ? (playingTrailer ? (movie.trailerId || movie.id) : (activeEpisode ? activeEpisode.id : movie.id))
    : (playingTrailer ? (movie.trailerId || movie.id) : movie.id);

  const currentPlayTitle = (movie?.seasons && movie.seasons.length > 0)
    ? (playingTrailer ? `${movie.title} - العرض التشويقي` : (activeEpisode ? `${movie.title} - ${activeEpisode.title}` : movie.title))
    : (playingTrailer ? `${movie.title} - العرض التشويقي` : movie.title);

  useEffect(() => {
    if (movie?.video) {
      const video = document.createElement('video');
      video.src = movie.video;
      video.onloadedmetadata = () => {
        const hours = Math.floor(video.duration / 3600);
        const minutes = Math.floor((video.duration % 3600) / 60);
        const seconds = Math.floor(video.duration % 60);
        if (hours > 0) {
          setDuration(`${hours}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`);
        } else {
          setDuration(`${minutes}:${seconds.toString().padStart(2, '0')}`);
        }
      };
    }
  }, [movie?.video]);

  useEffect(() => {
    if (movie) {
      const shouldPlayTrailer = location.search.includes('playTrailer=true');
      const shouldPlayMovie = location.search.includes('play=true') || playerSettings.autoplay;
      
      if (shouldPlayTrailer && movie.trailer) {
        setPlayingTrailer(true);
        setIsPlaying(true);
      } else if (shouldPlayMovie && movie.video) {
        setPlayingTrailer(false);
        setIsPlaying(true);
      }
    }
  }, [location.search, movie, playerSettings.autoplay]);

  function formatBytes(bytesStr: string) {
    if (!bytesStr) return "غير متوفر";
    const bytes = parseInt(bytesStr, 10);
    if (isNaN(bytes) || bytes === 0) return "غير متوفر";
    const k = 1024;
    const sizes = ['بايت', 'كيلوبايت', 'ميغابايت', 'جيجابايت', 'تيرابايت'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  }

  if (!movie) return <div className="pt-24 text-center">جاري التحميل...</div>;

  const isFav = isFavorite(movie.id);

  return (
    <div className={`min-h-screen pb-24 relative overflow-x-clip transition-colors duration-300 ${
      isKidsMovie 
        ? isDark 
          ? 'bg-gradient-to-b from-[#1a1230] via-[#0d0a1b] to-[#0a0c16] text-white' 
          : 'bg-gradient-to-b from-[#fff0f3] via-[#f7f5ff] to-[#f4f6fa] text-slate-800'
        : isDark ? 'bg-[#0a0f1a] text-white' : 'bg-[#f4f6fa] text-slate-800'
    }`}>
      {/* Blurred Background Image for Kids Movie Page */}
      {isKidsMovie && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 select-none">
          {/* Mobile Background */}
          <img 
            src="/images/background.jpg" 
            alt="Kids Background Mobile" 
            className="w-full h-full object-cover blur-[80px] scale-125 md:hidden opacity-35 dark:opacity-20"
            style={{
              maskImage: 'radial-gradient(circle at center, black 30%, transparent 80%)',
              WebkitMaskImage: 'radial-gradient(circle at center, black 30%, transparent 80%)'
            }}
            referrerPolicy="no-referrer"
          />
          {/* PC Background */}
          <img 
            src="/images/background-pc.jpg" 
            alt="Kids Background PC" 
            className="w-full h-full object-cover blur-[100px] scale-125 hidden md:block opacity-45 dark:opacity-25"
            style={{
              maskImage: 'radial-gradient(circle at center, black 30%, transparent 85%)',
              WebkitMaskImage: 'radial-gradient(circle at center, black 30%, transparent 85%)'
            }}
            referrerPolicy="no-referrer"
          />
          {/* Overlay to ensure legibility of content */}
          <div className={`absolute inset-0 ${
            isDark 
              ? 'bg-gradient-to-b from-[#1a1230]/40 via-[#0d0a1b]/70 to-[#0a0c16]' 
              : 'bg-gradient-to-b from-[#fff0f3]/40 via-[#f7f5ff]/75 to-[#f4f6fa]'
          }`} />
        </div>
      )}
      {/* Hero Section / Player */}
      <div className={`w-full aspect-video bg-black flex items-center justify-center shadow-2xl transition-all duration-300 ${
        isPlaying 
          ? 'sticky md:relative top-0 z-50 overflow-visible h-auto max-h-[80vh] md:max-w-none md:mx-0 md:mt-0 md:rounded-none' 
          : 'relative md:h-[70vh] md:max-w-6xl md:mx-auto md:mt-8 md:rounded-[2.5rem] md:border md:border-white/10 overflow-hidden'
      }`}>
        <AnimatePresence mode="wait">
          {!isPlaying ? (
            <motion.div
              key="cover"
              layoutId={`movie-cover-${movie.id}`}
              className="absolute inset-0 w-full h-full cursor-pointer group"
              onClick={() => setIsPlaying(true)}
            >
              <img src={movie.cover || null} alt={movie.title} className="w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity duration-500" referrerPolicy="no-referrer" loading="lazy" />
              <div className={`absolute inset-0 bg-gradient-to-t transition-colors duration-300 ${
                isDark ? 'from-[#0a0f1a]' : 'from-[#f4f6fa]'
              }`} />
              
              <motion.div 
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="absolute inset-0 m-auto w-20 h-20 bg-blue-600/80 backdrop-blur-md rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(37,99,235,0.6)]"
              >
                <Play size={32} fill="currentColor" className="ml-1" />
              </motion.div>

              {/* Progress Bar for Movie */}
              {playerSettings.resumeWatching && !movie.seasons && getMovieProgress(movie.id) > 0 && (
                <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-white/20">
                  <div 
                    className="h-full bg-blue-500 shadow-[0_0_15px_rgba(37,99,235,1)]" 
                    style={{ width: `${Math.min(100, Math.max(0, (getMovieProgress(movie.id) / (movie.duration || 100)) * 100))}%` }} 
                  />
                </div>
              )}
            </motion.div>
          ) : (
            <motion.div
              key="player"
              layoutId={`movie-cover-${movie.id}`}
              className="absolute inset-0 w-full h-full bg-black z-40 flex items-center justify-center"
              transition={{ duration: 0.6, type: "spring" }}
            >
              <CustomVideoPlayer 
                src={currentPlaySrc} 
                title={currentPlayTitle} 
                isTrailer={playingTrailer}
                initialTime={(!playingTrailer && playerSettings.resumeWatching) ? getMovieProgress(currentPlayId) : 0}
                onProgress={(current, duration) => {
                  if (!playingTrailer && movie) {
                    saveMovieProgress(currentPlayId, current);
                    const historyMovie = activeEpisode 
                      ? { 
                          ...movie, 
                          video: activeEpisode.video, 
                          id: movie.id, 
                          episodeId: activeEpisode.id, 
                          episodeTitle: activeEpisode.title,
                          episodeThumbnail: activeEpisode.thumbnail || '',
                          seasonName: movie.seasons?.[selectedSeasonIdx]?.name 
                        }
                      : movie;
                    addToHistory(historyMovie, current, duration);
                  }
                }}
                onClose={() => { setIsPlaying(false); setPlayingTrailer(false); }} 
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Details (Morph down when playing) */}
      <motion.div 
        layout
        className="max-w-7xl mx-auto px-4 sm:px-6 py-8 relative z-10"
      >
        {/* Title and Quick Badges */}
        <div className="mb-8">
          <motion.h1 
            layoutId={`title-${movie.id}`} 
            className={`text-3xl sm:text-4xl md:text-6xl font-black mb-4 leading-tight transition-colors duration-300 text-start ${
              isKidsMovie
                ? 'bg-gradient-to-r from-pink-500 via-purple-500 to-sky-500 text-transparent bg-clip-text drop-shadow-[0_2px_4px_rgba(244,114,182,0.15)] font-extrabold'
                : isDark ? 'text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-100 to-gray-300' : 'text-slate-900'
            }`}
            dir="auto"
          >
            {movie.title}
          </motion.h1>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs sm:text-sm">
            {movie.info?.rating && (
              <span className={`flex items-center gap-1.5 px-3 py-1 rounded-full font-bold shadow-sm ${
                isKidsMovie 
                  ? 'bg-amber-400/20 text-amber-500 border border-amber-400/30'
                  : 'bg-amber-500/10 text-amber-400 border border-amber-500/20 shadow-[0_0_10px_rgba(245,158,11,0.05)]'
              }`}>
                <Star size={14} fill="currentColor" />
                {movie.info.rating}
              </span>
            )}
            {movie.info?.year && (
              <span className={`flex items-center gap-1.5 border px-3 py-1 rounded-full transition-colors duration-300 ${
                isKidsMovie
                  ? 'bg-pink-400/10 text-pink-500 border-pink-400/20'
                  : isDark ? 'bg-white/5 text-gray-300 border-white/10' : 'bg-white text-slate-600 border-slate-200 shadow-sm'
              }`}>
                <Calendar size={14} className={isKidsMovie ? 'text-pink-500' : 'text-blue-500'} />
                {movie.info.year}
              </span>
            )}
            {movie.info?.quality && (
              <span className={`border px-3 py-1 rounded-full font-bold ${
                isKidsMovie
                  ? 'bg-purple-400/10 text-purple-500 border-purple-400/20'
                  : 'bg-blue-600/15 text-blue-400 border border-blue-500/20'
              }`}>
                {movie.info.quality}
              </span>
            )}
            {movie.info?.age && (
              <span className={`border px-3 py-1 rounded-full font-bold ${
                isKidsMovie
                  ? 'bg-sky-400/10 text-sky-500 border-sky-400/20'
                  : 'bg-[#F2BC06]/15 text-[#F2BC06] border border-[#F2BC06]/20'
              }`}>
                {movie.info.age}
              </span>
            )}
            
            {playerSettings.resumeWatching && !movie.seasons && getMovieProgress(movie.id) > 0 && (
              <span className="flex items-center gap-1.5 bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 px-3 py-1 rounded-full font-bold shadow-[0_0_10px_rgba(16,185,129,0.05)]">
                <Clock size={14} />
                استكمال: {formatDuration(getMovieProgress(movie.id))}
              </span>
            )}
          </div>
        </div>

        {/* Action Controls Panel */}
        <div className={`flex flex-wrap items-center gap-4 backdrop-blur-xl p-4 sm:p-5 mb-8 border transition-colors duration-300 ${
          isKidsMovie
            ? isDark
              ? 'rounded-[2.5rem] bg-[#1a1230]/40 border-pink-500/20 shadow-[0_10px_35px_rgba(244,114,182,0.15)]'
              : 'rounded-[2.5rem] bg-white border-pink-100 shadow-[0_10px_35px_rgba(244,114,182,0.1)]'
            : isDark ? 'bg-white/[0.02] border-white/5 rounded-3xl' : 'bg-white border-slate-200/60 shadow-md rounded-3xl'
        }`}>
          {movie.trailer && (
            <motion.button 
              layout
              onClick={() => {
                if (isPlaying && playingTrailer) {
                  setPlayingTrailer(false);
                  setIsPlaying(true);
                } else {
                  setPlayingTrailer(true);
                  setIsPlaying(true);
                }
              }}
              className={`flex-1 sm:flex-initial flex items-center justify-center gap-2.5 px-8 py-4 rounded-2xl font-black transition-all hover:scale-105 active:scale-95 text-base shadow-lg group ${
                isPlaying && playingTrailer
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-[0_0_20px_rgba(37,99,235,0.4)]'
                  : 'bg-gradient-to-r from-[#F2BC06] to-[#dca505] text-black shadow-[0_0_20px_rgba(242,188,6,0.3)]'
              }`}
            >
              <AnimatePresence mode="wait">
                {isPlaying && playingTrailer ? (
                  <motion.span
                    key="play-btn-content"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center gap-2"
                  >
                    <Play size={20} fill="currentColor" />
                    <span>شاهد الآن</span>
                  </motion.span>
                ) : (
                  <motion.span
                    key="trailer-btn-content"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center gap-2"
                  >
                    <Clapperboard size={20} className="group-hover:rotate-12 transition-transform duration-300" />
                    <span>العرض التشويقي</span>
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          )}
          
          <div className="flex gap-3 w-full sm:w-auto justify-end">
            <button 
              onClick={() => toggleFavorite(movie)}
              className={`flex-1 sm:flex-initial w-14 h-14 rounded-2xl flex items-center justify-center border transition-all active:scale-95 ${
                isFav 
                  ? 'bg-pink-500/10 text-pink-500 border-pink-500/30 shadow-[0_0_20px_rgba(236,72,153,0.15)] hover:bg-pink-500 hover:text-white' 
                  : isDark 
                    ? 'bg-white/5 border-white/10 text-gray-300 hover:bg-white/10 hover:text-white'
                    : 'bg-white border-slate-200 text-slate-600 shadow-sm hover:bg-slate-50 hover:text-slate-800'
              }`}
              title="إضافة إلى المفضلة"
            >
              <Heart size={22} fill={isFav ? "currentColor" : "none"} className={isFav ? 'scale-110' : ''} />
            </button>
            
            <button 
              onClick={() => setShowComments(true)}
              className={`flex-1 sm:flex-initial w-14 h-14 rounded-2xl flex items-center justify-center hover:bg-blue-600 hover:text-white hover:border-blue-500 transition-all active:scale-95 shadow-lg ${
                isDark 
                  ? 'bg-white/5 border border-white/10 text-gray-300 hover:shadow-[0_0_20px_rgba(37,99,235,0.3)]'
                  : 'bg-white border border-slate-200 text-slate-600 hover:shadow-[0_4px_12px_rgba(37,99,235,0.15)] hover:bg-blue-50'
              }`}
              title="التعليقات"
            >
              <MessageSquare size={22} />
            </button>

            <button 
              onClick={() => setShowDownloadModal(true)}
              className={`flex-1 sm:flex-initial w-14 h-14 rounded-2xl flex items-center justify-center hover:bg-blue-600 hover:text-white hover:border-blue-500 transition-all active:scale-95 shadow-lg ${
                isDark 
                  ? 'bg-white/5 border border-white/10 text-gray-300 hover:shadow-[0_0_20px_rgba(37,99,235,0.3)]'
                  : 'bg-white border border-slate-200 text-slate-600 hover:shadow-[0_4px_12px_rgba(37,99,235,0.15)] hover:bg-blue-50'
              }`}
              title="تنزيل العمل"
            >
              <Download size={22} />
            </button>
          </div>
        </div>

        {/* Info Grid and Description layout (Bento Style) */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Right/Top Column: Story Card */}
          <div className="lg:col-span-2 flex flex-col gap-6">
            <div className={`border backdrop-blur-md p-6 sm:p-8 rounded-[2rem] shadow-xl relative overflow-hidden transition-colors duration-300 ${
              isKidsMovie
                ? isDark
                  ? 'bg-white/[0.04] border-pink-500/20 shadow-[0_10px_35px_rgba(244,114,182,0.1)]'
                  : 'bg-white/85 border-pink-200 shadow-[0_10px_35px_rgba(244,114,182,0.08)]'
                : isDark ? 'bg-gradient-to-b from-white/[0.03] to-transparent border-white/5' : 'bg-white border-slate-200'
            }`}>
              <div className="absolute top-0 right-0 w-32 h-32 bg-pink-500/5 rounded-full blur-3xl pointer-events-none" />
              <h3 className={`text-xl font-bold mb-4 border-r-4 pr-3 transition-colors duration-300 ${
                isKidsMovie ? 'border-pink-500 text-pink-500' : 'border-blue-500 text-blue-500'
              } ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}>وصف {movie.title}</h3>
              <p className={`leading-relaxed text-base sm:text-lg font-medium transition-colors duration-300 ${
                isDark ? 'text-gray-300' : 'text-slate-700'
              }`}>
                {movie.info?.description || "لا يوجد وصف متوفر. استمتع بمشاهدة هذا العمل الرائع حصرياً على منصة BCN+ MEDIA مع أفضل جودة ممكنة."}
              </p>
            </div>
          </div>

          {/* Left/Bottom Column: Technical Details Bento Grid (Legendary on Phone) */}
          <div className="flex flex-col gap-6">
            <div className={`border backdrop-blur-md p-6 sm:p-8 rounded-[2rem] shadow-xl relative overflow-hidden transition-colors duration-300 ${
              isKidsMovie
                ? isDark
                  ? 'bg-white/[0.04] border-purple-500/20 shadow-[0_10px_35px_rgba(168,85,247,0.1)]'
                  : 'bg-white/85 border-purple-200 shadow-[0_10px_35px_rgba(168,85,247,0.08)]'
                : isDark ? 'bg-gradient-to-b from-white/[0.03] to-transparent border-white/5' : 'bg-white border-slate-200'
            }`}>
              <div className="absolute top-0 left-0 w-32 h-32 bg-purple-500/5 rounded-full blur-3xl pointer-events-none" />
              <h3 className={`text-xl font-bold mb-6 border-r-4 pr-3 transition-colors duration-300 ${
                isKidsMovie ? 'border-purple-500 text-purple-500' : 'border-[#F2BC06] text-amber-500'
              } ${
                isDark ? 'text-white' : 'text-slate-900'
              }`}>تفاصيل {movie.title}</h3>
              
              <div className="grid grid-cols-2 gap-4">
                
                {movie.info?.rating && (
                  <div className={`border rounded-2xl p-4 flex flex-col gap-2 transition-all duration-300 ${
                    isDark ? 'bg-white/[0.02] border-white/5 hover:bg-white/[0.04]' : 'bg-slate-50 border-slate-100 hover:bg-slate-100/70'
                  }`}>
                    <span className={`text-xs flex items-center gap-1 transition-colors duration-300 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                      <Star size={14} className="text-amber-400" />
                      التقييم
                    </span>
                    <span className={`text-base font-black transition-colors duration-300 ${isDark ? 'text-white' : 'text-slate-800'}`}>{movie.info.rating} / 10</span>
                  </div>
                )}

                {movie.info?.year && (
                  <div className={`border rounded-2xl p-4 flex flex-col gap-2 transition-all duration-300 ${
                    isDark ? 'bg-white/[0.02] border-white/5 hover:bg-white/[0.04]' : 'bg-slate-50 border-slate-100 hover:bg-slate-100/70'
                  }`}>
                    <span className={`text-xs flex items-center gap-1 transition-colors duration-300 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                      <Calendar size={14} className="text-blue-400" />
                      سنة الإنتاج
                    </span>
                    <span className={`text-base font-black transition-colors duration-300 ${isDark ? 'text-white' : 'text-slate-800'}`}>{movie.info.year}</span>
                  </div>
                )}

                {movie.info?.quality && (
                  <div className={`border rounded-2xl p-4 flex flex-col gap-2 transition-all duration-300 ${
                    isDark ? 'bg-white/[0.02] border-white/5 hover:bg-white/[0.04]' : 'bg-slate-50 border-slate-100 hover:bg-slate-100/70'
                  }`}>
                    <span className={`text-xs flex items-center gap-1 transition-colors duration-300 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                      <Tv size={14} className="text-purple-400" />
                      الجودة
                    </span>
                    <span className={`text-base font-black transition-colors duration-300 ${isDark ? 'text-white' : 'text-slate-800'}`}>{movie.info.quality}</span>
                  </div>
                )}

                {duration && (
                  <div className={`border rounded-2xl p-4 flex flex-col gap-2 transition-all duration-300 ${
                    isDark ? 'bg-white/[0.02] border-white/5 hover:bg-white/[0.04]' : 'bg-slate-50 border-slate-100 hover:bg-slate-100/70'
                  }`}>
                    <span className={`text-xs flex items-center gap-1 transition-colors duration-300 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                      <Clock size={14} className="text-green-400" />
                      المدة
                    </span>
                    <span className={`text-base font-black truncate transition-colors duration-300 ${isDark ? 'text-white' : 'text-slate-800'}`} title={duration}>{duration}</span>
                  </div>
                )}

                {movie.info?.age && (
                  <div className={`border rounded-2xl p-4 flex flex-col gap-2 transition-all duration-300 ${
                    isDark ? 'bg-white/[0.02] border-white/5 hover:bg-white/[0.04]' : 'bg-slate-50 border-slate-100 hover:bg-slate-100/70'
                  }`}>
                    <span className={`text-xs flex items-center gap-1 transition-colors duration-300 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                      <Shield size={14} className="text-[#F2BC06]" />
                      الفئة العمرية
                    </span>
                    <span className="text-base font-black text-[#F2BC06]">{movie.info.age}</span>
                  </div>
                )}

                <div className={`border rounded-2xl p-4 flex flex-col gap-2 transition-all duration-300 ${
                  isDark ? 'bg-white/[0.02] border-white/5 hover:bg-white/[0.04]' : 'bg-slate-50 border-slate-100 hover:bg-slate-100/70'
                }`}>
                  <span className={`text-xs flex items-center gap-1 transition-colors duration-300 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                    <Globe size={14} className="text-emerald-400" />
                    اللغة
                  </span>
                  <span className={`text-base font-black transition-colors duration-300 ${isDark ? 'text-white' : 'text-slate-800'}`}>{movie.info?.language || "العربية"}</span>
                </div>

                {movie.info?.genre && (
                  <div className={`border rounded-2xl p-4 flex flex-col gap-2 transition-all duration-300 col-span-2 ${
                    isDark ? 'bg-white/[0.02] border-white/5 hover:bg-white/[0.04]' : 'bg-slate-50 border-slate-100 hover:bg-slate-100/70'
                  }`}>
                    <span className={`text-xs flex items-center gap-1 transition-colors duration-300 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                      <Film size={14} className="text-rose-400" />
                      التصنيف
                    </span>
                    <span className={`text-base font-black transition-colors duration-300 ${isDark ? 'text-white' : 'text-slate-800'}`}>{movie.info.genre}</span>
                  </div>
                )}

              </div>
            </div>
          </div>

        </div>

        {/* Seasons and Episodes Section */}
        {movie.seasons && movie.seasons.length > 0 && (
          <div className="mt-16 md:mt-24">
            <div className="flex items-center gap-4 mb-8">
              <div className={`p-3 rounded-2xl ${
                isKidsMovie
                  ? 'bg-pink-500/15 text-pink-500 shadow-[0_0_15px_rgba(244,114,182,0.25)]'
                  : isDark ? 'bg-blue-500/10 text-blue-400' : 'bg-blue-50 text-blue-600'
              }`}>
                {isKidsMovie ? <Baby className="w-6 h-6 md:w-8 md:h-8" /> : <Tv className="w-6 h-6 md:w-8 md:h-8" />}
              </div>
              <h3 className={`text-2xl md:text-3xl font-black tracking-tight transition-colors duration-300 ${
                isKidsMovie
                  ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-transparent bg-clip-text'
                  : isDark ? 'text-white' : 'text-slate-900'
              }`}>المواسم والحلقات</h3>
            </div>

            {/* Season Tabs */}
            {movie.seasons.length > 0 && (
              <div className="flex gap-4 mb-10 overflow-x-auto pb-4 scrollbar-none snap-x">
                {movie.seasons.map((season, sIdx) => {
                  const isSelected = selectedSeasonIdx === sIdx;
                  
                  // Calculate rating & year
                  const epsWithRating = season.episodes.filter(ep => ep.rating && !isNaN(parseFloat(String(ep.rating))));
                  const calculatedRating = epsWithRating.length > 0 
                    ? (epsWithRating.reduce((acc, ep) => acc + parseFloat(String(ep.rating)), 0) / epsWithRating.length).toFixed(1)
                    : null;
                  const seasonRating = calculatedRating || movie.info?.rating || null;
                    
                  const years = season.episodes.filter(ep => ep.year).map(ep => parseInt(String(ep.year))).filter(y => !isNaN(y));
                  const minYear = years.length > 0 ? Math.min(...years) : null;
                  const maxYear = years.length > 0 ? Math.max(...years) : null;
                  const calculatedYear = minYear !== null ? (minYear === maxYear ? minYear.toString() : `${minYear}-${maxYear}`) : null;
                  const seasonYear = calculatedYear || movie.info?.year || null;

                  return (
                    <button
                      key={season.id}
                      onClick={() => {
                        setSelectedSeasonIdx(sIdx);
                        if (season.episodes && season.episodes.length > 0) {
                          setActiveEpisode(season.episodes[0]);
                        }
                      }}
                      className={`relative flex items-center gap-3 p-2 pl-4 rounded-2xl transition-all duration-300 snap-center shrink-0 border-2 ${
                        isSelected
                          ? isKidsMovie
                            ? 'border-pink-500 bg-pink-500/10 shadow-[0_0_15px_rgba(244,114,182,0.3)]'
                            : 'border-blue-500 bg-blue-500/10'
                          : isKidsMovie
                            ? isDark
                              ? 'border-pink-500/10 bg-pink-500/5 hover:bg-pink-500/15'
                              : 'border-pink-200/50 bg-pink-50/50 hover:bg-pink-100/50'
                            : isDark
                              ? 'border-white/5 bg-white/5 hover:bg-white/10'
                              : 'border-slate-200 bg-white hover:bg-slate-50'
                      }`}
                    >
                      <div className="w-12 h-16 md:w-16 md:h-24 rounded-xl overflow-hidden shrink-0 shadow-md bg-slate-800">
                        <img 
                          src={season.cover || movie.cover || null} 
                          alt={season.name} 
                          className="w-full h-full object-cover" 
                          referrerPolicy="no-referrer" 
                        />
                      </div>
                      <div className="flex flex-col items-start gap-1">
                        <span className={`font-bold text-sm md:text-base ${
                          isSelected 
                            ? isKidsMovie ? 'text-pink-500' : 'text-blue-500' 
                            : isDark ? 'text-white' : 'text-slate-900'
                        }`}>
                          {season.name}
                        </span>
                        {(seasonRating || seasonYear) && (
                          <div className={`flex items-center gap-1.5 text-xs font-semibold ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                            {seasonRating && (
                              <span className="flex items-center gap-0.5 text-amber-500 font-black">
                                <Star size={12} fill="currentColor" className="text-amber-500" />
                                {seasonRating}
                              </span>
                            )}
                            {seasonRating && seasonYear && <span className="opacity-45 font-light">|</span>}
                            {seasonYear && (
                              <span className="font-mono">
                                {seasonYear}
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Episodes Grid - Horizontal Scroll with Thumbnails */}
            {movie.seasons[selectedSeasonIdx] && (
              <motion.div 
                key={selectedSeasonIdx}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
                className={`flex overflow-x-auto gap-4 pb-6 snap-x ${
                  isKidsMovie
                    ? 'scrollbar-thin scrollbar-thumb-pink-500/50 scrollbar-track-transparent'
                    : 'scrollbar-thin scrollbar-thumb-blue-500/50 scrollbar-track-transparent'
                }`}
              >
                {movie.seasons[selectedSeasonIdx].episodes.map((episode, epIdx) => {
                  const isActive = activeEpisode?.id === episode.id;
                  const progress = getMovieProgress(episode.id);
                  const hasProgress = playerSettings.resumeWatching && progress > 0;
                  
                  return (
                    <motion.div
                      key={episode.id}
                      whileHover={{ scale: 1.02, y: -4 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => {
                        setActiveEpisode(episode);
                        setPlayingTrailer(false);
                        setIsPlaying(true);
                      }}
                      className={`group relative cursor-pointer flex flex-col overflow-hidden transition-all duration-500 shrink-0 snap-start w-[140px] sm:w-[220px] md:w-72 border ${
                        isKidsMovie
                          ? 'rounded-[2rem]'
                          : 'rounded-2xl'
                      } ${
                        isActive
                          ? isKidsMovie
                            ? 'bg-pink-600/10 border-pink-500/60 shadow-[0_10px_25px_rgba(244,114,182,0.25)]'
                            : isDark 
                              ? 'bg-blue-600/10 border-blue-500/50 shadow-[0_0_20px_rgba(37,99,235,0.15)]'
                              : 'bg-blue-50/80 border-blue-400/50 shadow-lg shadow-blue-500/10'
                          : isKidsMovie
                            ? isDark
                              ? 'bg-[#1a1230]/40 border-pink-500/10 hover:bg-[#1a1230]/60 hover:border-pink-500/30'
                              : 'bg-pink-50/40 border-pink-100/60 hover:bg-pink-100/30 hover:border-pink-200/80 shadow-sm'
                            : isDark
                              ? 'bg-white/[0.02] border-white/10 hover:bg-white/[0.05] hover:border-white/20'
                              : 'bg-white border-slate-200/80 hover:bg-slate-50 hover:border-slate-300 shadow-sm'
                      }`}
                    >
                      {/* Thumbnail Container 16:9 */}
                      <div className="relative aspect-video w-full bg-slate-900 overflow-hidden">
                        {episode.thumbnail ? (
                          <img 
                            src={episode.thumbnail} 
                            alt={episode.title} 
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            loading="lazy"
                          />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center bg-slate-800 text-slate-500">
                            <Tv size={24} className="mb-1 sm:mb-2 opacity-50 sm:w-8 sm:h-8" />
                            <span className="text-[10px] sm:text-xs font-medium">لا توجد صورة</span>
                          </div>
                        )}
                        
                        {/* Overlay Gradient */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80" />
                        
                        {/* Play Indicator Overlay */}
                        <div className={`absolute inset-0 flex items-center justify-center bg-black/40 transition-opacity duration-300 ${isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
                          <div className={`w-8 h-8 sm:w-12 sm:h-12 rounded-full flex items-center justify-center backdrop-blur-md ${
                            isActive 
                              ? isKidsMovie 
                                ? 'bg-pink-500 text-white shadow-[0_0_20px_rgba(244,114,182,0.5)]'
                                : 'bg-blue-500 text-white shadow-[0_0_20px_rgba(37,99,235,0.5)]' 
                              : 'bg-white/20 text-white'
                          }`}>
                            <Play size={16} className={`sm:w-5 sm:h-5 ${isActive ? 'fill-white' : 'ml-0.5 sm:ml-1 fill-white'}`} />
                          </div>
                        </div>
                        
                        {/* Episode Number Badge */}
                        <div className={`absolute top-2 right-2 sm:top-3 sm:right-3 px-1.5 py-0.5 sm:px-2 sm:py-1 backdrop-blur-md rounded-full text-white font-bold text-[10px] sm:text-xs shadow-lg border ${
                          isKidsMovie
                            ? 'bg-pink-500 border-pink-400/20'
                            : 'bg-black/60 border-white/10'
                        }`}>
                          الحلقة {epIdx + 1}
                        </div>

                        {/* Duration Badge */}
                        {episode.duration && (
                          <div className="absolute bottom-2 right-2 sm:bottom-3 sm:right-3 px-1.5 py-0.5 bg-black/70 backdrop-blur-md rounded text-white font-mono text-[9px] sm:text-[10px] border border-white/10">
                            {formatDuration(episode.duration)}
                          </div>
                        )}
                        
                        {/* Progress Bar */}
                        {hasProgress && (
                          <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20">
                            <div 
                              className={`h-full shadow-lg ${
                                isKidsMovie 
                                  ? 'bg-pink-500 shadow-[0_0_10px_rgba(244,114,182,0.8)]' 
                                  : 'bg-blue-500 shadow-[0_0_10px_rgba(37,99,235,0.8)]'
                              }`} 
                              style={{ width: `${Math.min(100, Math.max(0, (progress / (episode.duration || 100)) * 100))}%` }} 
                            />
                          </div>
                        )}
                      </div>

                      {/* Content Details */}
                      <div className="p-2 sm:p-4 flex flex-col flex-grow justify-between relative z-10">
                        <div>
                          <h4 className={`font-bold text-xs sm:text-base leading-tight sm:leading-snug line-clamp-2 mb-1 sm:mb-2 transition-colors duration-300 ${
                            isActive
                              ? isKidsMovie ? 'text-pink-500 font-extrabold' : 'text-blue-400'
                              : isDark
                                ? isKidsMovie
                                  ? 'text-white group-hover:text-pink-400'
                                  : 'text-white group-hover:text-blue-400'
                                : isKidsMovie
                                  ? 'text-slate-800 group-hover:text-pink-600'
                                  : 'text-slate-800 group-hover:text-blue-600'
                          }`} dir="auto">
                            {episode.title}
                          </h4>
                        </div>

                        <div className="mt-1 sm:mt-3 flex flex-col gap-1 sm:gap-2">
                          <div className="flex flex-wrap items-center gap-1 sm:gap-1.5">
                            {movie.info?.quality && (
                              <span className={`px-1 py-0.5 sm:px-1.5 sm:py-0.5 border rounded text-[9px] sm:text-[10px] font-bold ${
                                isKidsMovie
                                  ? 'bg-purple-600/15 text-purple-400 border-purple-500/20'
                                  : 'bg-blue-600/15 text-blue-400 border-blue-500/20'
                              }`}>
                                {movie.info.quality}
                              </span>
                            )}
                            {(episode.year || movie.info?.year) && (
                              <span className={`px-1 py-0.5 sm:px-1.5 sm:py-0.5 border rounded text-[9px] sm:text-[10px] font-medium ${
                                isKidsMovie
                                  ? 'bg-pink-400/10 text-pink-500 border-pink-400/20'
                                  : isDark ? 'bg-white/5 text-gray-300 border-white/10' : 'bg-slate-100 text-slate-600 border-slate-200'
                              }`}>
                                {episode.year || movie.info?.year}
                              </span>
                            )}
                            {(episode.rating || movie.info?.rating) && (
                              <span className={`px-1 py-0.5 sm:px-1.5 sm:py-0.5 border rounded text-[9px] sm:text-[10px] font-black flex items-center gap-0.5 ${
                                isKidsMovie
                                  ? 'bg-amber-400/25 text-amber-500 border-amber-400/30'
                                  : 'bg-amber-500/15 text-amber-400 border-amber-500/20'
                              }`}>
                                <Star size={8} className="sm:w-[10px] sm:h-[10px]" fill="currentColor" />
                                {episode.rating || movie.info?.rating}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </motion.div>
            )}
          </div>
        )}

        {/* Similar Movies Suggestion (Placeholder) */}
        <div className="mt-16">
          <h3 className={`text-xl font-bold mb-6 border-r-4 pr-3 transition-colors duration-300 ${
            isKidsMovie ? 'border-pink-500 text-pink-500 font-extrabold' : 'border-blue-500'
          } ${
            isDark ? 'text-white' : 'text-slate-900'
          }`}>أعمال مشابهة</h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {((isKidsMovie ? library?.kids : library?.movies) || []).slice(0, 5).map(m => (
              <div key={m.id} onClick={() => { setIsPlaying(false); }} className={`group relative overflow-hidden aspect-[2/3] cursor-pointer ${isKidsMovie ? 'rounded-[2rem]' : 'rounded-lg'}`}>
                <Link to={`/movie/${m.id}`} className="absolute inset-0 z-20"></Link>
                <img src={m.cover || null} alt={m.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" referrerPolicy="no-referrer" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                  <h4 className="text-white font-bold text-start w-full" dir="auto">{m.title}</h4>
                </div>
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Download Modal with Exquisite responsive layouts and light transparency */}
      <AnimatePresence>
        {showDownloadModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-md p-4 md:p-6"
            style={{ willChange: 'opacity' }}
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 10 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 10 }}
              transition={{ type: "spring", damping: 30, stiffness: 400, mass: 0.8 }}
              className={`backdrop-blur-3xl border rounded-[2rem] p-5 md:p-6 w-full max-w-[90vw] sm:max-w-sm md:max-w-md relative overflow-hidden transition-all duration-300 ${
                isDark 
                  ? 'bg-[#070b13]/85 border-white/10 shadow-[0_0_40px_rgba(0,0,0,0.8)]' 
                  : 'bg-white/95 border-slate-200 shadow-2xl'
              }`}
            >
              {/* Cover Blur Background Accent */}
              <div className="absolute inset-0 w-full h-full opacity-15 pointer-events-none scale-125 blur-3xl">
                 <img src={(movie.seasons && movie.seasons.length > 0) ? (movie.seasons[selectedSeasonIdx].cover || movie.cover || null) : (movie.cover || null)} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              
              <div className="relative z-10 flex flex-col items-center text-center gap-6">
                {/* Movie Cover Artwork - responsive sizes */}
                <div className="relative group">
                  <img 
                    src={(movie.seasons && movie.seasons.length > 0) ? (movie.seasons[selectedSeasonIdx].cover || movie.cover || null) : (activeEpisode?.thumbnail || movie.cover || null)} 
                    alt="cover" 
                    className={`w-32 h-24 sm:w-48 sm:h-32 object-cover rounded-2xl shadow-2xl border group-hover:scale-105 transition-transform duration-300 ${
                      isDark ? 'border-white/10' : 'border-slate-200/80 shadow-md'
                    } ${(!activeEpisode || (movie.seasons && movie.seasons.length > 0)) && 'w-28 h-40 sm:w-32 sm:h-48 md:w-36 md:h-52'}`} 
                    referrerPolicy="no-referrer" 
                  />
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-black/50 to-transparent pointer-events-none" />
                </div>

                <div className="w-full">
                  <h2 className={`text-xl sm:text-2xl md:text-3xl font-black tracking-tight transition-colors duration-300 line-clamp-2 ${
                    isDark ? 'text-white' : 'text-slate-900'
                  }`}>{movie.title}</h2>
                  
                  {activeEpisode && movie.seasons && (
                    <div className="flex justify-center mt-3">
                      <div className={`px-4 py-1.5 rounded-xl border text-sm font-bold flex items-center gap-2 ${
                        isDark ? 'bg-blue-500/10 border-blue-500/20 text-blue-400' : 'bg-blue-50 border-blue-100 text-blue-600'
                      }`}>
                        <Tv size={14} />
                        <span>{movie.seasons[selectedSeasonIdx].name}</span>
                        <span className="opacity-50">•</span>
                        <span>{activeEpisode.title}</span>
                      </div>
                    </div>
                  )}
                  
                  {/* Badges next to quality (الجودة، السنة، الفئة العمرية، التقييم) */}
                  <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
                    {movie.info?.quality && (
                      <span className="px-2.5 py-1 bg-blue-600/15 text-blue-400 border border-blue-500/20 rounded-full text-xs font-bold flex items-center gap-1.5 shadow-[0_0_10px_rgba(37,99,235,0.05)]">
                        <Tv size={12} />
                        {movie.info.quality}
                      </span>
                    )}
                    {movie.info?.year && (
                      <span className={`px-2.5 py-1 border rounded-full text-xs font-medium flex items-center gap-1.5 transition-colors duration-300 ${
                        isDark ? 'bg-white/5 text-gray-300 border-white/10' : 'bg-slate-100 text-slate-600 border-slate-200'
                      }`}>
                        <Calendar size={12} className="text-blue-500" />
                        {movie.info.year}
                      </span>
                    )}
                    {movie.info?.age && (
                      <span className="px-2.5 py-1 bg-[#F2BC06]/15 text-[#F2BC06] border border-[#F2BC06]/20 rounded-full text-xs font-extrabold flex items-center gap-1.5">
                        <Shield size={12} />
                        {movie.info.age}
                      </span>
                    )}
                    {movie.info?.rating && (
                      <span className="px-2.5 py-1 bg-amber-500/15 text-amber-400 border border-amber-500/20 rounded-full text-xs font-black flex items-center gap-1.5 shadow-[0_0_10px_rgba(245,158,11,0.05)]">
                        <Star size={12} fill="currentColor" />
                        {movie.info.rating}
                      </span>
                    )}
                  </div>
                </div>

                {/* Movie Description inside Download Modal */}
                {!activeEpisode && (
                  <p className={`text-xs sm:text-sm leading-relaxed max-w-md line-clamp-3 md:line-clamp-4 rounded-2xl border transition-colors duration-300 ${
                    isDark ? 'text-gray-300 bg-black/40 border-white/5' : 'text-slate-600 bg-slate-50 border-slate-200/60'
                  } p-3`}>
                    {movie.info?.description || "استمتع بتحميل هذا العمل بجودة فائقة السرعة والدقة مباشرة من سيرفرات السحابة الآمنة."}
                  </p>
                )}

                {/* Download Size distinctive framed container (إطار مميز) */}
                {((activeEpisode ? activeEpisode.size : movie.size) || movie.size) && (
                  <div className={`w-full max-w-md border rounded-2xl p-4 flex items-center justify-between shadow-[0_0_15px_rgba(59,130,246,0.1)] group transition-all duration-300 ${
                    isDark 
                      ? 'bg-gradient-to-r from-blue-500/10 via-indigo-500/5 to-purple-500/10 border-blue-500/20 hover:border-blue-500/40' 
                      : 'bg-blue-50/40 border-blue-100 hover:border-blue-300'
                  }`}>
                    <span className={`text-xs sm:text-sm font-bold flex items-center gap-2 transition-colors duration-300 ${
                      isDark ? 'text-gray-300' : 'text-slate-600'
                    }`}>
                      <Database size={16} className="text-blue-400 animate-pulse" />
                      حجم التنزيل
                    </span>
                    <span className={`text-sm font-black transition-colors duration-300 px-3 py-1 border rounded-xl ${
                      isDark ? 'bg-white/5 border-white/10 text-white' : 'bg-white border-slate-200 text-blue-600 font-bold'
                    }`}>
                      {formatBytes((activeEpisode ? activeEpisode.size : movie.size) || movie.size || '')}
                    </span>
                  </div>
                )}
                
                {/* Responsive grid for actions */}
                <div className="w-full flex flex-col sm:flex-row gap-3 mt-2">
                  <button 
                    disabled={isDownloading}
                    onClick={handleDownload} 
                    className={`flex-1 text-white py-3 sm:py-4 rounded-2xl font-black flex justify-center items-center gap-2 transition-all hover:scale-[1.02] active:scale-95 shadow-[0_0_20px_rgba(59,130,246,0.3)] text-sm sm:text-base ${
                      isDownloading 
                        ? 'bg-blue-600/50 cursor-not-allowed border border-blue-500/20' 
                        : 'bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500'
                    }`}
                  >
                    {isDownloading ? (
                      <>
                        <Loader2 size={18} className="animate-spin text-white" />
                        <span>جاري التحضير...</span>
                      </>
                    ) : (
                      <>
                        <Download size={18}/> 
                        <span>تحميل</span>
                      </>
                    )}
                  </button>
                  <button 
                    disabled={isDownloading}
                    onClick={() => setShowDownloadModal(false)} 
                    className={`flex-1 py-3 sm:py-4 rounded-2xl font-black transition-all hover:scale-[1.02] active:scale-95 text-sm sm:text-base disabled:opacity-55 disabled:cursor-not-allowed border transition-colors duration-300 ${
                      isDark 
                        ? 'bg-white/5 hover:bg-white/10 border-white/10 text-gray-300 hover:text-white' 
                        : 'bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-700'
                    }`}
                  >
                    إلغاء
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {/* Comments Panel */}
        {showComments && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className={`fixed inset-0 z-[45] flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/70 backdrop-blur-sm transition-all duration-300 ${isPlaying ? 'max-md:top-[56.25vw] max-md:bg-black/40' : ''}`}
            onClick={(e) => {
              if (e.target === e.currentTarget) setShowComments(false);
            }}
          >
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className={`w-full max-w-4xl flex flex-col rounded-t-3xl sm:rounded-3xl shadow-2xl border-t sm:border overflow-hidden transition-all duration-300 ${
                isDark ? 'bg-[#0f172a] border-white/10' : 'bg-white border-slate-200'
              } ${isPlaying ? 'h-[calc(100vh-56.25vw)] sm:h-[60vh] md:max-h-[550px]' : 'h-[75vh] sm:h-[80vh] md:max-h-[600px]'}`}
            >
              {/* Header */}
              <div className={`p-4 sm:p-5 flex items-center justify-between border-b ${isDark ? 'border-white/10 bg-slate-900/60' : 'border-slate-100 bg-slate-50'}`}>
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <MessageSquare size={24} className="text-blue-500" />
                    {comments.length > 0 && (
                      <span className="absolute -top-1.5 -right-1.5 bg-blue-600 text-[10px] font-bold text-white w-4 h-4 rounded-full flex items-center justify-center">
                        {comments.length}
                      </span>
                    )}
                  </div>
                  <div>
                    <h3 className={`text-base font-black ${isDark ? 'text-white' : 'text-slate-800'}`}>
                      تعليقات Google Drive
                    </h3>
                    <p className="text-[10px] text-gray-500 text-right">مزامنة حقيقية ومباشرة</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <button
                    onClick={fetchComments}
                    disabled={isRefreshingComments}
                    className={`p-2 rounded-full transition-all ${
                      isDark ? 'hover:bg-white/10 text-gray-400 hover:text-white' : 'hover:bg-slate-200 text-slate-500 hover:text-slate-800'
                    } ${isRefreshingComments ? 'animate-spin' : ''}`}
                    title="تحديث التعليقات"
                  >
                    <RefreshCw size={18} />
                  </button>
                  <button
                    onClick={() => setShowComments(false)}
                    className={`p-2 rounded-full transition-colors ${
                      isDark ? 'hover:bg-white/10 text-gray-400 hover:text-white' : 'hover:bg-slate-200 text-slate-500 hover:text-slate-800'
                    }`}
                  >
                    <X size={20} />
                  </button>
                </div>
              </div>

              {/* Scrollable list of comments */}
              <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4 hide-scrollbar">
                {comments.length > 0 ? (
                  comments.map(comment => {
                    const isExpanded = expandedReplies[comment.id] || false;
                    const replyCount = comment.replies?.length || 0;
                    
                    return (
                      <motion.div 
                        key={comment.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className={`p-4 rounded-2xl border transition-all text-right ${
                          comment.resolved
                            ? isDark ? 'bg-emerald-950/20 border-emerald-500/20' : 'bg-emerald-50/50 border-emerald-100'
                            : isDark ? 'bg-slate-900/40 border-white/5 hover:border-white/10' : 'bg-slate-50 border-slate-100 hover:border-slate-200'
                        }`}
                      >
                        {/* Comment Header */}
                        <div className="flex items-start justify-between gap-3 mb-2 flex-row-reverse">
                          <div className="flex items-center gap-3 flex-row-reverse">
                            <div className="relative">
                              {comment.author?.photoLink ? (
                                <img 
                                  src={comment.author.photoLink} 
                                  alt={comment.author.displayName} 
                                  className="w-9 h-9 rounded-full object-cover border border-white/10"
                                  referrerPolicy="no-referrer"
                                />
                              ) : (
                                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-bold text-sm">
                                  {(comment.author?.displayName || 'م').charAt(0).toUpperCase()}
                                </div>
                              )}
                              {comment.resolved && (
                                <span className="absolute -bottom-1 -right-1 bg-emerald-500 text-white p-0.5 rounded-full shadow-md">
                                  <CheckCircle2 size={10} />
                                </span>
                              )}
                            </div>
                            <div className="text-right">
                              <div className="flex items-center gap-2 flex-wrap flex-row-reverse">
                                <span className={`text-xs font-bold ${isDark ? 'text-gray-200' : 'text-slate-800'}`}>
                                  {comment.author?.displayName || 'مستخدم BCN+'}
                                </span>
                                {comment.resolved && (
                                  <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-bold">
                                    محلول
                                  </span>
                                )}
                              </div>
                              <span className={`text-[10px] block ${isDark ? 'text-gray-500' : 'text-slate-400'}`}>
                                {new Date(comment.createdTime).toLocaleDateString('ar-EG', {
                                  year: 'numeric',
                                  month: 'short',
                                  day: 'numeric',
                                  hour: '2-digit',
                                  minute: '2-digit',
                                  hour12: true
                                })}
                              </span>
                            </div>
                          </div>
                          
                          <button className={`p-1.5 rounded-full ${isDark ? 'hover:bg-white/5 text-gray-500 hover:text-gray-400' : 'hover:bg-slate-200 text-slate-400 hover:text-slate-600'}`}>
                            <MoreVertical size={16} />
                          </button>
                        </div>

                        {/* Comment Body */}
                        <div className="pr-12 pl-2">
                          <p className={`text-sm leading-relaxed ${isDark ? 'text-gray-300' : 'text-slate-700'}`}>
                            {comment.content}
                          </p>

                          {/* Footer Actions */}
                          <div className="mt-4 flex items-center gap-4 text-xs justify-start flex-row-reverse">
                            <button
                              onClick={() => {
                                setExpandedReplies(prev => ({ ...prev, [comment.id]: !isExpanded }));
                              }}
                              className={`flex items-center gap-1 font-bold transition-colors flex-row-reverse ${
                                isDark ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-slate-800'
                              }`}
                            >
                              <MessageSquare size={14} />
                              {replyCount > 0 ? `${replyCount} ردود` : 'الردود'}
                            </button>
                          </div>

                          {/* Nested Replies Section */}
                          {isExpanded && (
                            <div className="mt-4 pt-4 border-t border-white/5 space-y-4 text-right">
                              {/* Replies List */}
                              {replyCount > 0 && (
                                <div className="space-y-3 pl-2 border-r border-dashed border-white/10 pr-2">
                                  {comment.replies.map((reply: any) => (
                                    <div key={reply.id} className="flex gap-3 flex-row-reverse">
                                      {reply.author?.photoLink ? (
                                        <img 
                                          src={reply.author.photoLink} 
                                          alt={reply.author.displayName} 
                                          className="w-7 h-7 rounded-full object-cover border border-white/10"
                                          referrerPolicy="no-referrer"
                                        />
                                      ) : (
                                        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-xs">
                                          {(reply.author?.displayName || 'م').charAt(0).toUpperCase()}
                                        </div>
                                      )}
                                      <div className="flex-1 text-right pr-2">
                                        <div className="flex items-center gap-2 flex-row-reverse justify-end">
                                          <span className={`text-[11px] font-bold ${isDark ? 'text-gray-300' : 'text-slate-800'}`}>
                                            {reply.author?.displayName || 'مستخدم BCN+'}
                                          </span>
                                          <span className={`text-[9px] ${isDark ? 'text-gray-500' : 'text-slate-400'}`}>
                                            {new Date(reply.createdTime).toLocaleDateString('ar-EG', {
                                              hour: '2-digit',
                                              minute: '2-digit',
                                              hour12: true
                                            })}
                                          </span>
                                        </div>
                                        <p className={`text-xs mt-0.5 leading-relaxed ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>
                                          {reply.content}
                                        </p>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              )}

                              {/* Quick Reply Form */}
                              <div className="flex items-center gap-2 mt-2 flex-row-reverse">
                                <input
                                  type="text"
                                  value={replyInputs[comment.id] || ''}
                                  onChange={(e) => setReplyInputs(prev => ({ ...prev, [comment.id]: e.target.value }))}
                                  placeholder="اكتب رداً حقيقياً..."
                                  className={`flex-1 text-xs px-3 py-2 rounded-xl text-right focus:outline-none focus:ring-1 focus:ring-blue-500 transition-all ${
                                    isDark 
                                      ? 'bg-slate-950 text-white placeholder-slate-600 border border-white/5 focus:border-blue-500' 
                                      : 'bg-white text-slate-800 placeholder-slate-400 border border-slate-200 focus:border-blue-500'
                                  }`}
                                  onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                      e.preventDefault();
                                      handleAddReply(comment.id);
                                    }
                                  }}
                                />
                                <button
                                  onClick={() => handleAddReply(comment.id)}
                                  disabled={!(replyInputs[comment.id]?.trim())}
                                  className={`p-2 rounded-xl transition-all ${
                                    replyInputs[comment.id]?.trim()
                                      ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-md'
                                      : isDark ? 'bg-white/5 text-slate-600' : 'bg-slate-100 text-slate-400'
                                  }`}
                                >
                                  <CornerDownLeft size={14} />
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      </motion.div>
                    );
                  })
                ) : (
                  <div className={`py-12 flex flex-col items-center justify-center text-center p-6 ${isDark ? 'text-gray-500' : 'text-slate-400'}`}>
                    <MessageSquare size={48} className="mb-4 opacity-20" />
                    <p className="font-bold text-base">لا توجد تعليقات بعد لهذا الفيلم</p>
                    <p className="text-xs mt-2">كن أول من يكتب تعليقاً حقيقياً يُرفع تلقائياً لـ Google Drive!</p>
                  </div>
                )}
              </div>

              {/* Add Comment Input Form */}
              <div className={`p-4 sm:p-5 border-t ${isDark ? 'border-white/10 bg-slate-900/60' : 'border-slate-100 bg-slate-50'}`}>
                {!googleUser ? (
                  <div className="flex flex-col items-center gap-3">
                    <p className={`text-xs font-bold ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>سجل دخولك بـ Google لتتمكن من التعليق مباشرة</p>
                    <button 
                      onClick={loginWithGoogle}
                      className="w-full py-3 bg-white text-slate-800 rounded-xl font-bold text-sm shadow-md flex items-center justify-center gap-2 hover:bg-slate-50 transition-all border border-slate-200"
                    >
                      <Chrome size={18} className="text-blue-500" />
                      التسجيل عن طريق Google
                    </button>
                  </div>
                ) : (
                  <div className="relative flex items-center gap-3">
                    <div className="flex-1 relative">
                      <textarea
                        value={newComment}
                        onChange={(e) => setNewComment(e.target.value)}
                        placeholder="أكتب تعليقاً رئيسياً يُنشر على Google Drive..."
                        className={`w-full text-right resize-none rounded-2xl pl-16 pr-4 py-3 min-h-[50px] max-h-[120px] text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all ${
                          isDark 
                            ? 'bg-[#1e293b] text-white placeholder-gray-500 border-transparent' 
                            : 'bg-slate-100 text-slate-800 placeholder-slate-400 border-transparent focus:bg-white focus:border-blue-500'
                        }`}
                        rows={1}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            handleAddComment();
                          }
                        }}
                      />
                      <button
                        onClick={handleAddComment}
                        disabled={!newComment.trim()}
                        className={`absolute left-2.5 bottom-2 p-2.5 rounded-xl flex items-center justify-center transition-all ${
                          newComment.trim() 
                            ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-500/30 hover:scale-105 active:scale-95' 
                            : isDark ? 'bg-white/5 text-gray-500 cursor-not-allowed' : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                        }`}
                      >
                        <Send size={16} />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
