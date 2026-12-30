import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Info, Star, Calendar, Globe, Shield, Film, Tv, Baby, BookOpen, Moon, ChevronLeft, Clapperboard } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import Loader from '../components/Loader';
import { isContentAllowed } from '../lib/utils';

export default function Home() {
  const { library, loading, theme, playerSettings, getMovieProgress, user } = useAppContext();
  const navigate = useNavigate();
  const [currentSlide, setCurrentSlide] = useState(0);
  const [visibleCount, setVisibleCount] = useState(20);

  const isDark = theme === 'dark';

  const userAge = user?.age;

  // Memoized filtered content
  const filteredLibrary = useMemo(() => {
    if (!library) return null;
    return {
      movies: library.movies.filter(m => isContentAllowed(m.info?.age, userAge)),
      series: library.series.filter(m => isContentAllowed(m.info?.age, userAge)),
      kids: library.kids.filter(m => isContentAllowed(m.info?.age, userAge)),
      documentary: library.documentary.filter(m => isContentAllowed(m.info?.age, userAge)),
      islamic: library.islamic.filter(m => isContentAllowed(m.info?.age, userAge)),
    };
  }, [library, userAge]);

  // Get last 5 movies
  const recentMovies = filteredLibrary?.movies.slice(-5).reverse() || [];

  useEffect(() => {
    if (recentMovies.length === 0) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % recentMovies.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [recentMovies.length]);

  if (loading) return <Loader />;
  if (recentMovies.length === 0 && !loading && library) return (
    <div className={`pt-24 text-center min-h-screen ${isDark ? 'text-white' : 'text-slate-900'}`}>
      لا توجد بيانات متاحة تناسب عمرك.
    </div>
  );
  if (!library) return <div className="pt-24 text-center">لا توجد بيانات متاحة.</div>;

  const movie = recentMovies[currentSlide];

  const categories = [
    { id: 'movies', title: 'أفلام', icon: Film, bg: 'bg-blue-600', hover: 'hover:shadow-[0_0_20px_rgba(37,99,235,0.5)]' },
    { id: 'series', title: 'مسلسلات', icon: Tv, bg: 'bg-purple-600', hover: 'hover:shadow-[0_0_20px_rgba(147,51,234,0.5)]' },
    { id: 'kids', title: 'أطفال', icon: Baby, bg: 'bg-pink-500', hover: 'hover:shadow-[0_0_20px_rgba(236,72,153,0.5)]' },
    { id: 'documentary', title: 'وثائقي', icon: BookOpen, bg: 'bg-emerald-600', hover: 'hover:shadow-[0_0_20px_rgba(5,150,105,0.5)]' },
    { id: 'islamic', title: 'إسلامي', icon: Moon, bg: 'bg-yellow-500', hover: 'hover:shadow-[0_0_20px_rgba(234,179,8,0.5)]' },
  ];

  const allMedia = [
    ...(filteredLibrary?.movies || []),
    ...(filteredLibrary?.series || []),
    ...(filteredLibrary?.kids || []),
    ...(filteredLibrary?.documentary || []),
    ...(filteredLibrary?.islamic || [])
  ];

  return (
    <div className={`w-full relative min-h-screen overflow-x-hidden transition-colors duration-300 ${isDark ? 'bg-[#0a0f1a]' : 'bg-white'}`}>
      {/* Hero Section */}
      <div className="relative w-full h-[80vh] md:h-screen overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={movie.id}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
            className="absolute inset-0 w-full h-full"
          >
            {/* Background Cover */}
            <div className="absolute inset-0 w-full h-full">
              <img src={movie.cover || null} alt={movie.title} className="w-full h-full object-cover scale-100" referrerPolicy="no-referrer" loading="lazy" />
              {/* Gradients to blend into background */}
              <div className={`absolute inset-0 bg-gradient-to-t transition-colors duration-300 ${
                isDark 
                  ? 'from-[#0a0f1a] via-[#0a0f1a]/60 to-transparent' 
                  : 'from-[#f4f6fa] via-[#f4f6fa]/60 to-transparent'
              }`} />
              <div className={`absolute inset-0 bg-gradient-to-l transition-colors duration-300 ${
                isDark 
                  ? 'from-[#0a0f1a]/95 via-transparent to-transparent' 
                  : 'from-[#f4f6fa]/95 via-transparent to-transparent'
              }`} />
            </div>

            {/* Content */}
            <div className="absolute bottom-0 w-full p-6 md:p-12 max-w-7xl mx-auto pb-24 md:pb-32 flex flex-col gap-4 z-10">
              <motion.h1 
                initial={{ y: 24, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 1, 0.5, 1] }}
                className={`text-2xl sm:text-3xl md:text-5xl lg:text-5xl font-black drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)] leading-tight max-w-3xl transition-colors duration-300 ${
                  isDark ? 'text-white' : 'text-slate-900'
                }`}
                style={{ direction: /[\u0600-\u06FF]/.test(movie.title) ? 'rtl' : 'ltr', textAlign: /[\u0600-\u06FF]/.test(movie.title) ? 'right' : 'left' }}
              >
                {movie.title}
              </motion.h1>

              {movie.info && (
                <motion.div 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 1, 0.5, 1] }}
                  className={`flex flex-wrap items-center gap-3 md:gap-6 text-xs md:text-sm font-medium transition-colors duration-300 ${
                    isDark ? 'text-gray-300' : 'text-slate-700'
                  }`}
                >
                  {movie.info.rating && <span className="flex items-center gap-1 text-yellow-400"><Star size={16} fill="currentColor"/> {movie.info.rating}</span>}
                  {movie.info.year && <span className="flex items-center gap-1"><Calendar size={16}/> {movie.info.year}</span>}
                  {movie.info.quality && (
                    <span className={`px-2 py-0.5 border rounded backdrop-blur-sm transition-colors duration-300 ${
                      isDark ? 'border-white/20 bg-white/10' : 'border-slate-300 bg-white/60'
                    }`}>
                      {movie.info.quality}
                    </span>
                  )}
                  {movie.info.age && <span className="px-2 py-0.5 border border-red-500/50 text-red-400 rounded bg-red-500/10 backdrop-blur-sm flex items-center gap-1"><Shield size={14}/> {movie.info.age}</span>}
                  {movie.info.language && <span className="flex items-center gap-1"><Globe size={16}/> {movie.info.language}</span>}
                </motion.div>
              )}

              <motion.p 
                initial={{ y: 16, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 1, 0.5, 1] }}
                className={`max-w-2xl text-xs sm:text-sm md:text-base leading-relaxed line-clamp-2 md:line-clamp-3 drop-shadow transition-colors duration-300 ${
                  isDark ? 'text-gray-300/90' : 'text-slate-700/90'
                }`}
              >
                {movie.info?.description || "لا يوجد وصف متوفر لهذا الفيلم. استمتع بالمشاهدة الحصرية على BCN+ MEDIA بجودة عالية."}
              </motion.p>

              <motion.div 
                initial={{ y: 16, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.5, ease: [0.25, 1, 0.5, 1] }}
                className="flex items-center gap-3 md:gap-4 mt-4 md:mt-6"
              >
                <Link 
                  to={`/movie/${movie.id}`}
                  className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-4 md:px-8 py-2 md:py-3.5 rounded-lg text-xs md:text-base font-bold transition-all shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_30px_rgba(37,99,235,0.6)] hover:scale-105 active:scale-95"
                >
                  <Play size={16} fill="currentColor" /> شاهد الآن
                </Link>
                
                {movie.trailer && (
                  <Link 
                    to={`/movie/${movie.id}?playTrailer=true`}
                    className={`flex items-center gap-2 px-4 md:px-8 py-2 md:py-3.5 rounded-lg text-xs md:text-base font-bold transition-all hover:scale-105 active:scale-95 shadow-md group border ${
                      isDark 
                        ? 'bg-[#F2BC06]/10 hover:bg-[#F2BC06] border-[#F2BC06]/30 hover:border-[#F2BC06] text-[#F2BC06] hover:text-black shadow-[0_0_15px_rgba(242,188,6,0.1)] hover:shadow-[0_0_25px_rgba(242,188,6,0.3)]' 
                        : 'bg-[#F2BC06] hover:bg-[#d6a504] border-[#F2BC06] hover:border-[#d6a504] text-black shadow-[0_4px_12px_rgba(242,188,6,0.3)] hover:shadow-[0_6px_20px_rgba(242,188,6,0.4)]'
                    }`}
                  >
                    <Clapperboard size={16} className="group-hover:rotate-12 transition-transform duration-300" />
                    <span>العرض التشويقي</span>
                  </Link>
                )}
              </motion.div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Slide Indicators with magnificent visual styling */}
        <div className={`absolute bottom-8 md:bottom-16 left-1/2 -translate-x-1/2 flex items-center gap-2.5 z-20 backdrop-blur-md px-4 py-2 rounded-full border shadow-2xl transition-all duration-300 ${
          isDark ? 'bg-black/25 border-white/5' : 'bg-white/40 border-slate-200'
        }`}>
          {recentMovies.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`h-2 rounded-full transition-all duration-700 outline-none ${
                idx === currentSlide 
                  ? 'w-6 bg-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.8)]' 
                  : isDark ? 'w-2 bg-white/30 hover:bg-white/60' : 'w-2 bg-slate-800/30 hover:bg-slate-800/60'
              }`}
              title={`الشريحة ${idx + 1}`}
            />
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col gap-16 relative z-10">
        
        {/* Categories Section */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <h2 className={`text-2xl md:text-3xl font-black flex items-center gap-3 transition-colors duration-300 ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}>
              <div className="w-2 h-8 bg-blue-500 rounded-full"></div>
              التصنيفات
            </h2>
          </div>
          <div className="flex overflow-x-auto hide-scrollbar md:grid md:grid-cols-5 gap-3 md:gap-4 pb-4 md:pb-0 snap-x">
            {categories.map((cat, idx) => {
              const Icon = cat.icon;
              return (
                <motion.div
                  key={cat.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className={`flex-none w-28 md:w-auto snap-center group relative overflow-hidden rounded-2xl aspect-square md:aspect-[4/3] flex flex-col items-center justify-center p-4 md:p-6 ${cat.bg} ${cat.hover} transition-all duration-300 hover:scale-105`}
                >
                  <Link to={`/category/${cat.id}`} className="absolute inset-0 z-20"></Link>
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors duration-300"></div>
                  <Icon size={36} className="md:w-12 md:h-12 text-white mb-2 md:mb-4 drop-shadow-md group-hover:scale-110 transition-transform duration-300" />
                  <h3 className="text-white font-bold text-sm md:text-xl relative z-10 drop-shadow-md">{cat.title}</h3>
                </motion.div>
              );
            })}
          </div>
        </section>

        {/* All Movies/Content Section */}
        <section className="pb-12">
          <div className="flex items-center justify-between mb-8">
            <h2 className={`text-2xl md:text-3xl font-black flex items-center gap-3 transition-colors duration-300 ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}>
              <div className="w-2 h-8 bg-yellow-400 rounded-full"></div>
              كل الأعمال
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 md:gap-6">
            {allMedia.slice(0, visibleCount).map((item: any, idx: number) => (
              <motion.div
                key={`${item.id}-${idx}`}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: "0px 0px -50px 0px" }}
                transition={{ duration: 0.4, delay: (idx % 10) * 0.05 }}
                className="group flex flex-col gap-2"
              >
                <div className={`relative rounded-xl overflow-hidden aspect-[2/3] border transition-colors duration-300 ${
                  isDark ? 'bg-[#121826] border-white/5' : 'bg-white border-slate-200/60 shadow-md'
                }`}>
                  <Link to={`/movie/${item.id}`} className="absolute inset-0 z-20"></Link>
                  <img src={item.cover || null} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" referrerPolicy="no-referrer" loading="lazy" />
                  
                  {/* Top Overlays */}
                  <div className="absolute top-2 right-2 flex flex-col gap-1 z-10">
                    {item.info?.quality && (
                      <span className="bg-blue-600/90 backdrop-blur-md text-white text-[10px] font-bold px-2 py-1 rounded-md shadow-lg border border-white/10">
                        {item.info.quality}
                      </span>
                    )}
                  </div>
                  
                  {/* Play Button Overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="w-14 h-14 bg-blue-600/90 backdrop-blur rounded-full flex items-center justify-center scale-50 group-hover:scale-100 transition-all duration-300 shadow-[0_0_20px_rgba(37,99,235,0.5)]">
                      <Play size={24} className="text-white ml-1" fill="currentColor" />
                    </div>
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
                  <div className="flex items-center justify-between mt-1 text-xs">
                    <span className={`truncate mr-2 transition-colors duration-300 ${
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
            ))}
          </div>

          {visibleCount < allMedia.length && (
            <div className="mt-12 flex justify-center">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setVisibleCount(prev => prev + 20)}
                className={`px-12 py-4 rounded-2xl font-black text-lg transition-all shadow-xl active:scale-[0.98] ${
                  isDark
                    ? 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-600/20 hover:shadow-blue-600/40'
                    : 'bg-white border border-slate-200 text-blue-600 hover:bg-blue-50 shadow-sm'
                }`}
              >
                عرض المزيد
              </motion.button>
            </div>
          )}
        </section>

      </div>
    </div>
  );
}
