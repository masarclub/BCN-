import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { motion, AnimatePresence } from 'motion/react';
import { Play, HeartOff, Trash2, ArrowRight } from 'lucide-react';

export default function Favorites() {
  const { favorites, toggleFavorite, theme, playerSettings, getMovieProgress } = useAppContext();
  const navigate = useNavigate();

  const isDark = theme === 'dark';

  return (
    <div className={`min-h-screen pt-6 md:pt-8 pb-32 px-6 transition-colors duration-300 ${
      isDark ? 'bg-[#0a0f1a] text-white' : 'bg-[#f4f6fa] text-slate-800'
    }`}>
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-12">
          <motion.h1 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className={`text-3xl md:text-5xl font-black border-r-4 border-pink-500 pr-4 transition-colors duration-300 ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}
          >
            قائمتي المفضلة
          </motion.h1>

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

        {favorites.length === 0 ? (
          <div className={`text-center py-24 flex flex-col items-center gap-4 ${
            isDark ? 'text-gray-500' : 'text-slate-400'
          }`}>
            <HeartOff size={48} className="opacity-50" />
            <p>لا توجد أي أفلام أو مسلسلات في المفضلة.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
            <AnimatePresence mode="popLayout">
              {favorites.map((item, idx) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8, y: 20 }}
                  transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  className="group flex flex-col gap-2"
                >
                  <div className={`relative rounded-xl overflow-hidden aspect-[2/3] border shadow-lg transition-colors duration-300 ${
                    isDark ? 'bg-[#121826] border-white/5' : 'bg-white border-slate-200/60 shadow-md'
                  }`}>
                    <Link to={`/movie/${item.id}`} className="absolute inset-0 z-20"></Link>
                    <img src={item.cover || null} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" loading="lazy" />
                    
                    {/* Top Overlays - Quality Badge */}
                    <div className="absolute top-2 right-2 flex flex-col gap-1 z-10">
                      {item.info?.quality && (
                        <span className="bg-blue-600/90 backdrop-blur-md text-white text-[10px] font-bold px-2 py-1 rounded-md shadow-lg border border-white/10">
                          {item.info.quality}
                        </span>
                      )}
                    </div>
                    
                    {/* Top Left Corner - Delete Button */}
                    <button
                      onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleFavorite(item); }}
                      className="absolute top-2 left-2 z-30 w-8 h-8 rounded-full bg-black/60 backdrop-blur-md text-red-400 hover:text-white hover:bg-red-500 hover:scale-110 active:scale-95 flex items-center justify-center border border-white/10 shadow-lg transition-all"
                      title="إزالة من المفضلة"
                    >
                      <Trash2 size={14} />
                    </button>
                    
                    {/* Hover Overlay */}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center gap-4">
                      <Link 
                        to={`/movie/${item.id}`}
                        className="w-14 h-14 bg-blue-600 rounded-full flex items-center justify-center text-white scale-50 group-hover:scale-100 hover:scale-110 transition-all duration-300 shadow-[0_0_20px_rgba(37,99,235,0.5)] z-20 relative"
                      >
                        <Play size={24} fill="currentColor" className="ml-1" />
                      </Link>
                    </div>

                    {/* Progress Bar */}
                    {playerSettings.resumeWatching && getMovieProgress(item.id) > 0 && (
                      <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20 z-20">
                        <div 
                          className="h-full bg-blue-500 shadow-[0_0_10px_rgba(37,99,235,0.8)]" 
                          style={{ width: `${Math.min(100, Math.max(0, (getMovieProgress(item.id) / (item.duration || 100)) * 100))}%` }} 
                        />
                      </div>
                    )}
                  </div>
                  
                  {/* Title and details below the image */}
                  <div className="px-1">
                    <h3 className={`font-bold text-sm md:text-base truncate transition-colors duration-300 text-start ${
                      isDark ? 'text-white' : 'text-slate-800'
                    }`} title={item.title} dir="auto">{item.title}</h3>
                    <div className="flex items-center justify-between mt-1 text-xs transition-colors duration-300 text-gray-400">
                      <span className={`truncate mr-2 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>{item.info?.year || 'غير معروف'}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}
