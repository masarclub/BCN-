import React, { useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import { motion } from 'motion/react';
import { Star, Play, ArrowRight, Film, Tv, Baby, Globe, BookOpen } from 'lucide-react';
import Loader from '../components/Loader';
import { isContentAllowed } from '../lib/utils';

interface CategoryConfigItem {
  title: string;
  color: string;
  icon: React.ComponentType<any>;
  iconColor: string;
  lineColor: string;
}

const categoryConfig: Record<string, CategoryConfigItem> = {
  movies: { title: 'الأفلام', color: 'from-blue-500/20', icon: Film, iconColor: 'text-blue-500', lineColor: 'bg-blue-500' },
  series: { title: 'المسلسلات', color: 'from-purple-500/20', icon: Tv, iconColor: 'text-purple-500', lineColor: 'bg-purple-500' },
  kids: { title: 'عالم الأطفال', color: 'from-pink-500/15 via-purple-500/5', icon: Baby, iconColor: 'text-pink-500', lineColor: 'bg-pink-500' },
  documentary: { title: 'الأفلام الوثائقية', color: 'from-green-500/20', icon: Globe, iconColor: 'text-green-500', lineColor: 'bg-green-500' },
  islamic: { title: 'المحتوى الإسلامي', color: 'from-yellow-500/20', icon: BookOpen, iconColor: 'text-yellow-500', lineColor: 'bg-yellow-500' },
};

export default function CategoryPage() {
  const { categoryId } = useParams();
  const { library, loading, theme, playerSettings, getMovieProgress, user } = useAppContext();
  const navigate = useNavigate();

  const isDark = theme === 'dark';
  const [visibleCount, setVisibleCount] = React.useState(20);

  const userAge = user?.age;

  const items = useMemo(() => {
    if (!library) return [];
    const categoryItems = (library as any)[categoryId || 'movies'] || [];
    return categoryItems.filter((item: any) => isContentAllowed(item.info?.age, userAge));
  }, [library, categoryId, userAge]);

  if (loading) return <Loader />;

  const config = categoryConfig[categoryId || ''] || { 
    title: 'التصنيف', 
    color: 'from-gray-500/20',
    icon: Film,
    iconColor: 'text-blue-500',
    lineColor: 'bg-blue-500'
  };
  
  const isKids = categoryId === 'kids';

  return (
    <div className={`min-h-screen pt-6 md:pt-8 pb-32 px-6 bg-gradient-to-b ${
      isKids
        ? isDark
          ? 'from-[#1a1230] via-[#0d0a1b] to-[#0a0c16]'
          : 'from-[#fff0f3] via-[#f7f5ff] to-[#f4f6fa]'
        : `${config.color} to-transparent`
    } transition-colors duration-300 relative overflow-hidden ${
      isDark ? 'bg-[#0a0f1a] text-white' : 'bg-[#f4f6fa] text-slate-800'
    }`}>
      {/* Blurred Background Image for Kids Page */}
      {isKids && (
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

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-12">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3.5"
          >
            {/* Icon to the right of the blue line (first in RTL) */}
            {isKids ? (
              <img 
                src="/logo1.png" 
                alt="Kids Logo" 
                className="w-10 h-10 md:w-14 md:h-14 shrink-0 object-contain drop-shadow-[0_4px_12px_rgba(244,114,182,0.4)]" 
                referrerPolicy="no-referrer" 
              />
            ) : config.icon ? (
              <config.icon className={`w-8 h-8 md:w-11 md:h-11 shrink-0 ${config.iconColor}`} />
            ) : null}
            
            {/* The Blue Line separator */}
            <div className={`h-8 md:h-11 w-1.5 rounded-full shrink-0 ${config.lineColor}`} />
            
            {/* Title Text */}
            <h1 className={`text-3xl md:text-5xl font-black transition-colors duration-300 ${
              isKids
                ? 'bg-gradient-to-r from-pink-500 via-purple-500 to-sky-500 text-transparent bg-clip-text drop-shadow-[0_2px_4px_rgba(244,114,182,0.15)] font-extrabold'
                : isDark ? 'text-white' : 'text-slate-900'
            }`}>
              {config.title}
            </h1>
          </motion.div>

          <motion.button 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            onClick={() => navigate(-1)}
            className={`flex items-center justify-center gap-2 rounded-full md:rounded-xl text-sm font-bold border transition-all hover:scale-[1.02] active:scale-95 p-2.5 md:px-4 md:py-2 ${
              isKids
                ? 'bg-gradient-to-r from-pink-500 to-rose-500 text-white border-pink-400 hover:brightness-110 shadow-lg shadow-pink-500/20'
                : isDark 
                  ? 'bg-white/5 border-white/10 text-gray-300 hover:bg-blue-600 hover:text-white hover:border-blue-600' 
                  : 'bg-white border-slate-200 text-slate-600 hover:bg-blue-600 hover:text-white hover:border-blue-600 shadow-sm'
            }`}
          >
            <ArrowRight size={18} />
            <span className="hidden md:inline">الرجوع</span>
          </motion.button>
        </div>

        {items.length === 0 ? (
          <div className={`text-center py-24 ${isDark ? 'text-gray-500' : 'text-slate-400'}`}>لا يوجد محتوى في هذا القسم حالياً.</div>
        ) : (
          <>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
              {items.slice(0, visibleCount).map((item: any, idx: number) => {
                const genre = item.info?.genre || 'كرتون';
              const kidTags = [
                <span className="flex items-center gap-1">{genre} <img src="/logo1.png" alt="logo" className="w-3.5 h-3.5 object-contain" /></span>, 
                "مغامرة 🌈", 
                "ضحك 🎈", 
                "تعليمي 🎓", 
                "قصص 📖", 
                "ممتع ✨"
              ];
              const kidTag = kidTags[idx % kidTags.length];

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  className={`group flex flex-col gap-2 relative ${
                    isKids ? 'hover:scale-[1.04] hover:-translate-y-2 hover:rotate-1 duration-300' : ''
                  }`}
                >
                  <div className={`relative overflow-hidden aspect-[2/3] border transition-all duration-500 ${
                    isKids
                      ? isDark
                        ? 'rounded-[2rem] bg-[#1a1230]/40 border-pink-500/20 group-hover:border-pink-500/60 shadow-lg hover:shadow-[0_10px_30px_rgba(244,114,182,0.25)]'
                        : 'rounded-[2rem] bg-white border-pink-100 group-hover:border-pink-400 shadow-md hover:shadow-[0_10px_30px_rgba(244,114,182,0.18)]'
                      : isDark ? 'rounded-xl bg-[#121826] border-white/5' : 'rounded-xl bg-white border-slate-200/60 shadow-md'
                  }`}>
                    <Link to={`/movie/${item.id}`} className="absolute inset-0 z-20"></Link>
                    <img src={item.cover || null} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" loading="lazy" />
                    
                    {/* Top Overlays */}
                    <div className="absolute top-2.5 right-2.5 flex flex-col gap-1 z-10">
                      {isKids ? (
                        <span className="bg-pink-500 text-white text-[11px] font-black px-3 py-1 rounded-full shadow-md border border-white/20">
                          {kidTag}
                        </span>
                      ) : item.info?.quality && (
                        <span className="bg-blue-600/90 backdrop-blur-md text-white text-[10px] font-bold px-2 py-1 rounded-md shadow-lg border border-white/10">
                          {item.info.quality}
                        </span>
                      )}
                    </div>
                    
                    {/* Play Button Overlay */}
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <div className={`w-14 h-14 rounded-full flex items-center justify-center scale-50 group-hover:scale-100 transition-all duration-300 ${
                        isKids
                          ? 'bg-pink-500 text-white shadow-[0_0_20px_rgba(244,114,182,0.6)]'
                          : 'bg-blue-600/90 backdrop-blur rounded-full shadow-[0_0_20px_rgba(37,99,235,0.5)]'
                      }`}>
                        <Play size={24} className="text-white ml-1" fill="currentColor" />
                      </div>
                    </div>

                    {/* Progress Bar */}
                    {playerSettings.resumeWatching && getMovieProgress(item.id) > 0 && (
                      <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/20 z-20">
                        <div 
                          className={`h-full shadow-[0_0_10px_rgba(37,99,235,0.8)] ${isKids ? 'bg-pink-500' : 'bg-blue-500'}`} 
                          style={{ width: `${Math.min(100, Math.max(0, (getMovieProgress(item.id) / (item.duration || 100)) * 100))}%` }} 
                        />
                      </div>
                    )}
                  </div>
                  
                  {/* Title and details below the image */}
                  <div className="px-1 text-center">
                    <h3 className={`font-bold text-sm md:text-base truncate transition-colors duration-300 text-center ${
                      isKids
                        ? 'text-pink-500 font-extrabold text-[15px]'
                        : isDark ? 'text-white' : 'text-slate-800'
                    }`} title={item.title} dir="auto">{item.title}</h3>
                    <div className="flex items-center justify-center gap-2 mt-1 text-xs">
                      <span className={`truncate transition-colors duration-300 ${
                        isDark ? 'text-gray-400' : 'text-slate-500'
                      }`}>{item.info?.year || 'غير معروف'}</span>
                      {item.info?.rating && (
                        <span className="flex items-center gap-1 text-yellow-400 font-medium shrink-0">
                          {item.info.rating} <Star size={12} fill="currentColor"/>
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
            </div>

            {visibleCount < items.length && (
              <div className="mt-16 flex justify-center">
                <motion.button
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setVisibleCount(prev => prev + 20)}
                  className={`px-12 py-4 rounded-2xl font-black text-lg transition-all shadow-xl active:scale-[0.98] ${
                    isKids
                      ? 'bg-gradient-to-r from-pink-500 to-purple-600 text-white shadow-pink-500/20 hover:shadow-pink-500/40 border border-white/20'
                      : isDark
                        ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-600/20 hover:shadow-blue-600/40'
                        : 'bg-white border border-slate-200 text-blue-600 hover:bg-blue-50 shadow-sm'
                  }`}
                >
                  عرض المزيد
                </motion.button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
