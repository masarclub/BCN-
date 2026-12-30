import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Trash2, Clock, Calendar, Film, RotateCcw, ShieldAlert, AlertTriangle, ArrowRight, Tv } from 'lucide-react';

interface MobileWatchHistoryItemProps {
  key?: string | number;
  item: any;
  isDark: boolean;
  formatRelativeDate: any;
  formatDuration: any;
  getSeasonRating: any;
  getSeasonCover: any;
  removeFromHistory: any;
}

function MobileWatchHistoryItem({
  item,
  isDark,
  formatRelativeDate,
  formatDuration,
  getSeasonRating,
  getSeasonCover,
  removeFromHistory
}: MobileWatchHistoryItemProps) {
  const progress = item.duration > 0 ? Math.round((item.position / item.duration) * 100) : 0;
  const displayCover = getSeasonCover(item.movie, item.movie.seasonName);
  const rating = getSeasonRating(item.movie, item.movie.seasonName);
  const year = item.movie.info?.year;
  const quality = item.movie.info?.quality;
  const language = item.movie.info?.language || "العربية";

  // Background screenshot image
  let bgScreenshot = "";
  if (item.movie.episodeThumbnail) {
    bgScreenshot = item.movie.episodeThumbnail;
  } else if (item.movie.seasons && item.movie.episodeId) {
    for (const s of item.movie.seasons) {
      const ep = s.episodes.find((e: any) => e.id === item.movie.episodeId);
      if (ep && ep.thumbnail) {
        bgScreenshot = ep.thumbnail;
        break;
      }
    }
  }
  if (!bgScreenshot && item.movie.thumbnail) {
    bgScreenshot = item.movie.thumbnail;
  }
  if (!bgScreenshot) {
    bgScreenshot = displayCover;
  }

  const [isDeleting, setIsDeleting] = useState(false);

  const handleDragEnd = (event: any, info: any) => {
    // If swiped left more than 130px, or with high leftward velocity
    if (info.offset.x < -130 || info.velocity.x < -300) {
      setIsDeleting(true);
      setTimeout(() => {
        removeFromHistory(item.movie.id, item.movie.episodeId);
      }, 220);
    }
  };

  const triggerManualDelete = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDeleting(true);
    setTimeout(() => {
      removeFromHistory(item.movie.id, item.movie.episodeId);
    }, 220);
  };

  return (
    <div className="relative overflow-hidden rounded-2xl w-full select-none">
      
      {/* Background Red Swipe action view */}
      <div 
        onClick={triggerManualDelete}
        className="absolute inset-0 bg-gradient-to-r from-red-600 to-rose-600 flex items-center justify-start text-white rounded-2xl z-0 cursor-pointer"
      >
        <div className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col items-center gap-1">
          <Trash2 size={24} className="animate-pulse" />
          <span className="text-[10px] font-bold">حذف</span>
        </div>
      </div>

      {/* Foreground Swipeable Card Container */}
      <motion.div
        drag="x"
        dragDirectionLock
        dragConstraints={{ left: -180, right: 0 }}
        dragElastic={{ left: 0.15, right: 0.05 }}
        onDragEnd={handleDragEnd}
        animate={isDeleting ? { x: -500, opacity: 0 } : { x: 0 }}
        transition={{ type: "spring", stiffness: 350, damping: 28 }}
        className={`relative rounded-2xl p-3 border flex flex-col gap-3 overflow-hidden cursor-grab active:cursor-grabbing z-10 touch-pan-y ${
          isDark 
            ? 'bg-[#121826] border-white/5 hover:border-white/10 shadow-[0_4px_20px_rgba(0,0,0,0.2)]' 
            : 'bg-white border-slate-200 shadow-sm'
        }`}
      >
        {/* Faint Background Screenshot with high transparency */}
        {bgScreenshot && (
          <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden rounded-2xl select-none">
            <img 
              src={bgScreenshot} 
              alt="" 
              className="w-full h-full object-cover opacity-[0.09] blur-[0.5px] scale-105" 
              referrerPolicy="no-referrer"
            />
            <div className={`absolute inset-0 ${isDark ? 'bg-gradient-to-b from-[#121826]/20 via-[#121826]/50 to-[#121826]' : 'bg-gradient-to-b from-white/20 via-white/50 to-white'}`} />
          </div>
        )}

        {/* Top elements layout */}
        <div className="flex gap-3 relative min-h-[110px] z-10">
          
          {/* Play Link Overlay over entire upper part */}
          <Link 
            to={`/movie/${item.movie.id}?play=true${item.movie.episodeId ? `&episodeId=${item.movie.episodeId}` : ''}`}
            className="absolute inset-0 z-10"
          />

          {/* Right Side: Cover Container (First in RTL flex row = rendered on the right) */}
          <div className="relative w-[85px] h-[115px] rounded-xl overflow-hidden shrink-0 bg-slate-800 shadow-md">
            <img 
              src={displayCover || null} 
              alt={item.movie.title} 
              className="w-full h-full object-cover" 
              referrerPolicy="no-referrer"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            
            {/* Duration in bottom-right corner of the cover */}
            {item.duration > 0 && (
              <div className="absolute bottom-1 right-1 bg-black/75 backdrop-blur-sm px-1.5 py-0.5 rounded text-[9px] font-bold text-white font-mono">
                {formatDuration(item.duration)}
              </div>
            )}
          </div>

          {/* Left Side: Content info (Second in RTL flex row = rendered on the left) */}
          <div className="flex-grow flex flex-col justify-between py-1 text-start select-none pr-1">
            <div className="space-y-1.5 pl-2">
              
              {/* Watched Time Badge with icon inside clear, small frame */}
              <div className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-lg border text-[9px] font-bold transition-colors w-fit ${
                isDark 
                  ? 'bg-blue-500/10 border-blue-500/20 text-blue-400' 
                  : 'bg-blue-50 border-blue-100 text-blue-600'
              }`}>
                <Clock size={10} />
                <span>{formatRelativeDate(item.watchedAt)}</span>
              </div>

              {/* Title under Watched Time */}
              <h3 className={`font-bold text-sm line-clamp-1 leading-snug mt-1 ${
                isDark ? 'text-white' : 'text-slate-800'
              }`} dir="auto">
                {item.movie.title}
              </h3>
              
              {/* Season / Episode Info AND Genre/Classification under it */}
              {item.movie.seasonName && item.movie.episodeTitle ? (
                <div className="space-y-0.5">
                  <p className={`text-xs font-semibold ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>
                    {item.movie.seasonName} - {item.movie.episodeTitle}
                  </p>
                  <p className={`text-[10px] font-medium ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                    {item.movie.info?.genre || 'منوعات'}
                  </p>
                </div>
              ) : (
                <p className={`text-xs font-medium ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                  {item.movie.info?.genre || 'منوعات'}
                </p>
              )}
            </div>

            {/* Ratings and Meta row under the title */}
            <div className="flex flex-wrap items-center gap-1.5 mt-2 pl-2">
              {rating && (
                <span className="flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-amber-500/10 text-amber-500 text-[10px] font-black">
                  <span className="text-[9px]">★</span>
                  {rating}
                </span>
              )}
              
              {year && (
                <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium ${
                  isDark ? 'bg-white/5 text-gray-300' : 'bg-slate-100 text-slate-600'
                }`}>
                  {year}
                </span>
              )}

              {quality && (
                <span className="px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-500 text-[10px] font-bold">
                  {quality}
                </span>
              )}

              {language && (
                <span className={`px-1.5 py-0.5 rounded text-[10px] font-medium ${
                  isDark ? 'bg-white/5 text-gray-400' : 'bg-slate-100 text-slate-500'
                }`}>
                  {language}
                </span>
              )}
            </div>
          </div>

        </div>

        {/* Bottom element: Progress Bar only ("ولاتكتب شيئ فقط شريط المشاهدة") */}
        <div className="w-full pt-1 z-10 relative">
          <div className={`w-full h-1.5 rounded-full overflow-hidden ${isDark ? 'bg-white/10' : 'bg-slate-100'}`}>
            <div 
              className="h-full bg-gradient-to-r from-blue-600 to-indigo-500 rounded-full shadow-[0_0_8px_rgba(37,99,235,0.4)]"
              style={{ width: `${progress || 5}%` }}
            />
          </div>
        </div>

      </motion.div>
    </div>
  );
}

export default function WatchHistory() {
  const { watchHistory, clearHistory, removeFromHistory, theme } = useAppContext();
  const navigate = useNavigate();
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const sortedHistory = [...watchHistory].sort((a, b) => new Date(b.watchedAt).getTime() - new Date(a.watchedAt).getTime());

  const isDark = theme === 'dark';

  const formatDuration = (sec: number) => {
    if (!sec || isNaN(sec)) return '';
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = Math.floor(sec % 60);
    if (h > 0) {
      return `${h}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    }
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const getSeasonRating = (movieItem: any, seasonName: string | undefined) => {
    if (!seasonName || !movieItem.seasons) return movieItem.info?.rating || null;
    const season = movieItem.seasons.find((s: any) => s.name === seasonName);
    if (!season) return movieItem.info?.rating || null;
    const epsWithRating = season.episodes.filter((ep: any) => ep.rating && !isNaN(parseFloat(String(ep.rating))));
    if (epsWithRating.length > 0) {
      return (epsWithRating.reduce((acc: number, ep: any) => acc + parseFloat(String(ep.rating)), 0) / season.episodes.length).toFixed(1);
    }
    return movieItem.info?.rating || null;
  };

  const getSeasonCover = (movieItem: any, seasonName: string | undefined) => {
    if (!seasonName || !movieItem.seasons) return movieItem.cover || '';
    const season = movieItem.seasons.find((s: any) => s.name === seasonName);
    return season?.cover || movieItem.cover || '';
  };

  const formatRelativeDate = (dateStr: string) => {
    try {
      const date = new Date(dateStr);
      const now = new Date();
      const diffMs = now.getTime() - date.getTime();
      const diffMins = Math.floor(diffMs / 60000);
      const diffHours = Math.floor(diffMs / 3600000);
      const diffDays = Math.floor(diffMs / 86400000);

      if (diffMins < 1) return 'الآن';
      if (diffMins < 60) return `منذ ${diffMins} دقيقة`;
      if (diffHours < 24) return `منذ ${diffHours} ساعة`;
      if (diffDays === 1) return 'أمس';
      if (diffDays < 7) return `منذ ${diffDays} أيام`;
      return date.toLocaleDateString('ar-EG', { day: 'numeric', month: 'long', year: 'numeric' });
    } catch (e) {
      return '';
    }
  };

  const handleDeleteHistory = () => {
    clearHistory();
    setShowConfirmModal(false);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 pt-6 md:pt-8 pb-32 px-6 ${
      isDark ? 'bg-[#0a0f1a] text-white' : 'bg-[#f4f6fa] text-slate-800'
    }`} dir="rtl">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 w-full">
            <div>
              <motion.h1 
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className={`text-3xl md:text-5xl font-black mb-2 border-r-4 pr-4 ${
                  isDark ? 'text-white border-blue-500' : 'text-slate-950 border-blue-600'
                }`}
              >
                سجل المشاهدة
              </motion.h1>
              <p className={`text-sm ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                تصفح آخر العروض والأفلام التي شاهدتها وتابع من حيث توقفت.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {watchHistory.length > 0 && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setShowConfirmModal(true)}
                  className="flex items-center gap-2 px-5 py-3 rounded-full bg-red-600/10 hover:bg-red-600 text-red-500 hover:text-white transition-all border border-red-500/20 font-bold shadow-md"
                >
                  <Trash2 size={18} />
                  <span>مسح السجل بالكامل</span>
                </motion.button>
              )}

              <motion.button 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                onClick={() => navigate(-1)}
                className={`flex items-center justify-center gap-2 rounded-full md:rounded-xl text-sm font-bold border transition-all hover:scale-[1.02] active:scale-95 p-2.5 md:px-4 md:py-2 ${
                  isDark 
                    ? 'bg-white/5 border-white/10 text-gray-300 hover:bg-blue-600 hover:text-white hover:border-blue-600' 
                    : 'bg-white border-slate-200 text-slate-600 hover:bg-blue-600 hover:text-white hover:border-blue-600 shadow-sm'
                }`}
              >
                <ArrowRight size={18} />
                <span className="hidden md:inline">الرجوع</span>
              </motion.button>
            </div>
          </div>
        </div>

        {watchHistory.length === 0 ? (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`text-center py-24 flex flex-col items-center gap-4 rounded-3xl border border-dashed ${
              isDark ? 'bg-[#121826] border-white/5 text-gray-500' : 'bg-white border-slate-200 text-slate-400 shadow-sm'
            }`}
          >
            <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-2 ${
              isDark ? 'bg-white/5 text-blue-400' : 'bg-blue-50 text-blue-600'
            }`}>
              <Clock size={40} className="animate-pulse" />
            </div>
            <h3 className={`text-xl font-bold ${isDark ? 'text-white' : 'text-slate-800'}`}>سجل مشاهدتك فارغ</h3>
            <p className="max-w-md">لم تقم بمشاهدة أي محتوى بعد. تصفح الصفحة الرئيسية لمشاهدة أفضل الأفلام والمسلسلات الحصرية!</p>
            <Link 
              to="/" 
              className="mt-4 px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-full font-bold shadow-lg transition-all"
            >
              تصفح العروض
            </Link>
          </motion.div>
        ) : (
          <>
            {/* Desktop View (Grid Layout) */}
            <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              <AnimatePresence mode="popLayout">
                {sortedHistory.map((item, idx) => {
                  const progress = item.duration > 0 ? Math.round((item.position / item.duration) * 100) : 0;
                  const displayCover = getSeasonCover(item.movie, item.movie.seasonName);
                  
                  return (
                    <motion.div
                      key={`desktop-${item.movie.id}-${idx}`}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.9, y: 10 }}
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                      className={`group relative rounded-2xl overflow-hidden flex flex-col justify-between border transition-all ${
                        isDark 
                          ? 'bg-[#121826] border-white/5 hover:border-white/10 hover:shadow-2xl hover:shadow-black/40' 
                          : 'bg-white border-slate-200 shadow-sm hover:shadow-lg'
                      }`}
                    >
                      <div className="relative aspect-video w-full overflow-hidden">
                        <img 
                          src={displayCover || null} 
                          alt={item.movie.title} 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                          referrerPolicy="no-referrer"
                          loading="lazy"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-100" />
                        
                        {/* Play Button Overlay */}
                        <Link 
                          to={`/movie/${item.movie.id}?play=true${item.movie.episodeId ? `&episodeId=${item.movie.episodeId}` : ''}`}
                          className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40"
                        >
                          <span className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center shadow-lg transform scale-90 group-hover:scale-100 hover:scale-110 transition-all">
                            <Play size={20} fill="currentColor" className="ml-0.5" />
                          </span>
                        </Link>

                        {/* Date Indicator badge */}
                        <div className="absolute top-3 right-3 flex items-center gap-1.5 bg-black/60 backdrop-blur-md text-white text-[10px] md:text-xs px-2.5 py-1 rounded-md border border-white/10 shadow-lg">
                          <Calendar size={12} className="text-blue-400" />
                          <span>{formatRelativeDate(item.watchedAt)}</span>
                        </div>

                        {/* PC Delete Button */}
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            removeFromHistory(item.movie.id, item.movie.episodeId);
                          }}
                          className={`absolute top-3 left-3 flex items-center justify-center w-8 h-8 rounded-full border backdrop-blur-md transition-all duration-300 z-20 cursor-pointer ${
                            isDark 
                              ? 'bg-black/60 border-white/10 text-gray-400 hover:bg-red-600 hover:text-white hover:border-red-600 hover:scale-110' 
                              : 'bg-white/80 border-slate-200 text-slate-500 hover:bg-red-600 hover:text-white hover:border-red-600 hover:scale-110 shadow-sm'
                          }`}
                          title="حذف من السجل"
                        >
                          <Trash2 size={13} />
                        </button>
                        
                        {/* Season and Episode Info */}
                        {item.movie.seasonName && item.movie.episodeTitle && (
                          <div className="absolute bottom-3 right-3 flex items-center gap-1.5 bg-black/60 backdrop-blur-md text-white text-[10px] px-2 py-0.5 rounded border border-white/10">
                            <Tv size={10} className="text-blue-400" />
                            <span>{item.movie.seasonName} • {item.movie.episodeTitle}</span>
                          </div>
                        )}
                      </div>
                      <div className="p-4 flex-grow flex flex-col justify-between gap-3">
                        <div>
                          <h3 className={`font-bold text-sm md:text-base line-clamp-1 group-hover:text-blue-500 transition-colors text-start ${
                            isDark ? 'text-white' : 'text-slate-800'
                          }`} dir="auto">
                            {item.movie.title}
                          </h3>
                          
                          {/* Season / Episode Info AND Genre/Classification under it */}
                          {item.movie.seasonName && item.movie.episodeTitle ? (
                            <div className="space-y-1 mt-1 text-start">
                              <p className={`text-xs font-semibold ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>
                                {item.movie.seasonName} - {item.movie.episodeTitle}
                              </p>
                              <p className={`text-xs flex items-center gap-1 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                                <Film size={12} className="text-blue-500" />
                                <span>{item.movie.info?.genre || 'منوعات'}</span>
                              </p>
                            </div>
                          ) : (
                            <p className={`text-xs mt-1 flex items-center gap-1 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                              <Film size={12} className="text-blue-500" />
                              <span>{item.movie.info?.genre || 'منوعات'}</span>
                            </p>
                          )}
                        </div>

                        {/* Watch progress indicator */}
                        <div className="space-y-1.5">
                          <div className="flex justify-between text-[11px] font-bold">
                            <span className={isDark ? 'text-gray-400' : 'text-slate-500'}>مستوى المشاهدة</span>
                            <span className="text-blue-500">{progress}%</span>
                          </div>
                          <div className={`w-full h-1.5 rounded-full overflow-hidden ${isDark ? 'bg-white/10' : 'bg-slate-100'}`}>
                            <div 
                              className="h-full bg-gradient-to-r from-blue-600 to-indigo-500 rounded-full"
                              style={{ width: `${progress || 5}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

            {/* Mobile View (Horizontal Stacked Rectangles) */}
            <div className="flex flex-col gap-4 md:hidden">
              <AnimatePresence mode="popLayout">
                {sortedHistory.map((item, idx) => (
                  <MobileWatchHistoryItem
                    key={`mobile-${item.movie.id}-${item.movie.episodeId || 'movie'}-${idx}`}
                    item={item}
                    isDark={isDark}
                    formatRelativeDate={formatRelativeDate}
                    formatDuration={formatDuration}
                    getSeasonRating={getSeasonRating}
                    getSeasonCover={getSeasonCover}
                    removeFromHistory={removeFromHistory}
                  />
                ))}
              </AnimatePresence>
            </div>
          </>
        )}
      </div>

      {/* Confirmation Modal */}
      <AnimatePresence>
        {showConfirmModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowConfirmModal(false)}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className={`relative w-full max-w-md rounded-2xl p-6 shadow-2xl border ${
                isDark ? 'bg-[#121826] border-white/10 text-white' : 'bg-white border-slate-200 text-slate-800'
              }`}
            >
              <div className="flex items-center gap-4 mb-4 text-red-500">
                <div className="w-12 h-12 rounded-full bg-red-500/10 flex items-center justify-center">
                  <AlertTriangle size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-bold">تأكيد مسح السجل</h3>
                  <p className={`text-xs ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>إجراء غير قابل للتراجع</p>
                </div>
              </div>

              <p className={`text-sm leading-relaxed mb-6 ${isDark ? 'text-gray-300' : 'text-slate-600'}`}>
                هل أنت متأكد من رغبتك في حذف كامل سجل المشاهدة الخاص بك؟ سيتم مسح جميع بيانات تقدم المشاهدة لجميع الأفلام والمسلسلات بشكل نهائي.
              </p>

              <div className="flex items-center gap-3">
                <button
                  onClick={handleDeleteHistory}
                  className="flex-1 py-2.5 bg-red-600 hover:bg-red-500 active:scale-95 text-white font-bold rounded-xl text-sm transition-all shadow-lg"
                >
                  نعم، امسح السجل
                </button>
                <button
                  onClick={() => setShowConfirmModal(false)}
                  className={`flex-1 py-2.5 font-bold rounded-xl text-sm transition-all border ${
                    isDark 
                      ? 'bg-white/5 border-white/10 hover:bg-white/10 text-gray-300' 
                      : 'bg-slate-100 border-slate-200 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  إلغاء
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
