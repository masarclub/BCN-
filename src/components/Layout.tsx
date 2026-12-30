import React, { useState, useEffect, useRef } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Home, Heart, Settings as SettingsIcon, Menu, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import Footer from './Footer';
import Sidebar from './Sidebar';
import SearchModal from './SearchModal';
import Logo from './Logo';
import { useAppContext } from '../context/AppContext';

const navItems = [
  { path: '/', icon: Home, label: 'الرئيسية' },
  { path: '/favorites', icon: Heart, label: 'المفضلة' },
  { path: '/account', icon: SettingsIcon, label: 'الإعدادات' },
];

export default function Layout() {
  const location = useLocation();
  const { theme, isPlayingMovie } = useAppContext();
  const [scrolled, setScrolled] = useState(false);
  const [hideHeaderMobile, setHideHeaderMobile] = useState(false);
  
  const lastScrollY = useRef(0);
  const isPlayingMovieRef = useRef(isPlayingMovie);
  
  useEffect(() => {
    isPlayingMovieRef.current = isPlayingMovie;
  }, [isPlayingMovie]);

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  const isDark = theme === 'dark';

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setScrolled(currentScrollY > 50);
      
      if (currentScrollY > lastScrollY.current && currentScrollY > 100 && !isPlayingMovieRef.current) {
        setHideHeaderMobile(true);
      } else {
        setHideHeaderMobile(false);
      }
      lastScrollY.current = currentScrollY;
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className={`min-h-screen transition-colors duration-300 flex flex-col font-sans ${
      isDark ? 'bg-[#0a0f1a] text-white' : 'bg-white text-slate-800'
    }`} dir="rtl">
      {/* Header */}
      <header className={`fixed top-0 w-full z-40 transition-all duration-300 ${
        scrolled 
          ? isDark 
            ? 'bg-[#0a0f1a]/85 border-b border-white/5 py-3 shadow-lg shadow-black/20' 
            : 'bg-white/90 border-b border-slate-200/80 py-3 shadow-md shadow-slate-200/20' 
          : isDark 
            ? 'bg-transparent py-4 md:py-6' 
            : 'bg-white/90 py-4 md:py-6'
      } ${hideHeaderMobile ? '-translate-y-full md:translate-y-0' : 'translate-y-0'} backdrop-blur-md`}>
        <div className="max-w-7xl mx-auto px-4 md:px-6 relative">
          
          {/* MOBILE HEADER */}
          <div className="flex md:hidden items-center justify-between">
            {/* Right Side (RTL Start) */}
            <button 
              onClick={() => setIsSidebarOpen(true)} 
              className={`p-2 -mr-2 transition-colors ${isDark ? 'text-white hover:text-blue-400' : 'text-slate-800 hover:text-blue-600'}`}
            >
              <Menu size={28} />
            </button>
            
            {/* Center Logo */}
            <Link to="/" className="group absolute left-1/2 -translate-x-1/2">
               <Logo size="md" />
            </Link>

            {/* Left Side (RTL End) */}
            <button 
              onClick={() => setIsSearchOpen(true)} 
              className={`p-2 -ml-2 transition-colors ${isDark ? 'text-white hover:text-blue-400' : 'text-slate-800 hover:text-blue-600'}`}
            >
               <Search size={24} />
            </button>
          </div>

          {/* DESKTOP HEADER */}
          <div className="hidden md:flex items-center justify-between">
            {/* Right Side: Sidebar Menu Icon + Logo */}
            <div className="flex items-center gap-6">
              <button 
                onClick={() => setIsSidebarOpen(true)} 
                className={`transition-colors ${isDark ? 'text-white hover:text-blue-400' : 'text-slate-800 hover:text-blue-600'}`}
              >
                <Menu size={32} />
              </button>
              
              <Link to="/" className="group">
                 <Logo size="lg" />
              </Link>
            </div>
            
            <div className="flex items-center gap-8">
              {/* Far Left Search Button */}
              <button 
                onClick={() => setIsSearchOpen(true)} 
                className={`flex items-center gap-2 px-4 py-2 rounded-full border transition-all group ${
                  isDark 
                    ? 'bg-white/5 hover:bg-white/10 border-white/10 text-gray-300 hover:text-white' 
                    : 'bg-white hover:bg-slate-50 border-slate-200 text-slate-600 hover:text-slate-800 shadow-sm'
                }`}
              >
                <Search size={20} className={`transition-colors ${isDark ? 'text-gray-400 group-hover:text-blue-400' : 'text-slate-400 group-hover:text-blue-600'}`} />
                <span className="font-semibold text-xs md:text-sm">بحث سريع...</span>
              </button>
            </div>
          </div>
          
        </div>
      </header>

      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />

      <main className="flex-grow pt-20 md:pt-24 pb-20 md:pb-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={location.pathname}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>
      
      <Footer />

      {/* Bottom Navigation for Mobile */}
      <div className={`md:hidden fixed bottom-0 w-full backdrop-blur-md z-50 px-6 py-3 flex justify-between items-center border-t transition-colors duration-300 ${
        isDark 
          ? 'bg-[#0a0f1a]/95 border-white/5 shadow-[0_-5px_20px_rgba(0,0,0,0.5)]' 
          : 'bg-white/95 border-slate-200/80 shadow-[0_-5px_20px_rgba(15,23,42,0.05)]'
      }`}>
        {navItems.map((item) => {
          const isActive = location.pathname === item.path;
          const Icon = item.icon;
          return (
            <Link key={item.path} to={item.path} className="relative flex flex-col items-center gap-1 p-2">
              <motion.div
                animate={{ 
                  scale: isActive ? 1.15 : 1, 
                  color: isActive ? '#2563eb' : isDark ? '#9ca3af' : '#64748b'
                }}
              >
                <Icon size={24} />
              </motion.div>
              <span className={`text-[10px] font-bold ${isActive ? 'text-blue-600' : isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                {item.label}
              </span>
              {isActive && (
                <motion.div
                  layoutId="bottom-nav-indicator"
                  className="absolute -bottom-2 w-1/2 h-1 bg-blue-600 rounded-t-full shadow-[0_0_10px_rgba(37,99,235,0.6)]"
                />
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
