import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Home, Film, Tv, Baby, BookOpen, Moon, Heart, User, Sun, Trash2, Settings, Info, Shield, FileText, MessageSquare, Clock } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

export default function Sidebar({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const location = useLocation();
  const { theme, user } = useAppContext();

  const mainLinks = [
    { path: '/', icon: Home, label: 'الرئيسية' },
  ];

  const categoryLinks = [
    { path: '/category/movies', icon: Film, label: 'أفلام' },
    { path: '/category/series', icon: Tv, label: 'مسلسلات' },
    { path: '/category/kids', icon: Baby, label: 'أطفال' },
    { path: '/category/documentary', icon: BookOpen, label: 'وثائقي' },
    { path: '/category/islamic', icon: Moon, label: 'إسلامي' },
  ];

  const userLinks = [
    { path: '/favorites', icon: Heart, label: 'المفضلة' },
    { path: '/history', icon: Clock, label: 'سجل المشاهدات' },
  ];

  const supportLinks = [
    { path: '/about', icon: Info, label: 'عن الموقع', color: 'text-blue-500' },
    { path: '/privacy', icon: Shield, label: 'سياسة الخصوصية', color: 'text-emerald-500' },
    { path: '/terms', icon: FileText, label: 'شروط الاستخدام', color: 'text-purple-500' },
    { path: '/contact', icon: MessageSquare, label: 'اتصل بنا', color: 'text-pink-500' },
  ];

  const isDark = theme === 'dark';

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className={`fixed top-0 right-0 h-full w-72 ${
              isDark 
                ? 'bg-[#0a0f1a] text-white border-white/10' 
                : 'bg-white text-slate-800 border-slate-200 shadow-2xl'
            } z-[70] border-l flex flex-col`}
            dir="rtl"
          >
            <div className={`p-4 flex items-center justify-between border-b ${
              isDark ? 'border-white/5' : 'border-slate-100'
            }`}>
              <Link 
                to="/account" 
                onClick={onClose} 
                className={`flex-grow flex items-center gap-3 p-2 rounded-2xl transition-all ${
                  isDark ? 'hover:bg-white/5' : 'hover:bg-slate-50'
                }`}
              >
                <div className={`w-11 h-11 rounded-full flex items-center justify-center font-black text-lg shadow-inner flex-shrink-0 ${
                  isDark ? 'bg-blue-600/20 text-blue-400' : 'bg-blue-100 text-blue-600'
                }`}>
                  {user?.name?.charAt(0) || 'U'}
                </div>
                <div className="flex flex-col text-right overflow-hidden">
                  <span className={`font-bold text-sm truncate ${isDark ? 'text-white' : 'text-slate-900'}`}>
                    {user?.name || 'مستخدم BCN+'}
                  </span>
                  <span className={`text-[10px] truncate ${isDark ? 'text-gray-500' : 'text-slate-400'}`}>
                    {user?.email || 'user@bcnplus.media'}
                  </span>
                </div>
              </Link>
              <button onClick={onClose} className={`p-2 transition-colors mr-1 ${
                isDark ? 'text-gray-400 hover:text-white' : 'text-slate-400 hover:text-slate-800'
              }`}>
                <X size={20} />
              </button>
            </div>
            
            <div className="flex-grow overflow-y-auto py-6 px-4 space-y-6 hide-scrollbar">
              
              {/* الرئيسية */}
              <div className="flex flex-col gap-1">
                {mainLinks.map((link) => {
                  const isActive = location.pathname === link.path;
                  const Icon = link.icon;
                  return (
                    <Link
                      key={link.path}
                      to={link.path}
                      onClick={onClose}
                      className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                        isActive 
                          ? 'bg-blue-600 text-white font-bold shadow-[0_0_15px_rgba(37,99,235,0.3)]' 
                          : isDark 
                            ? 'text-gray-400 hover:bg-white/5 hover:text-white' 
                            : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                      }`}
                    >
                      <Icon size={20} />
                      <span>{link.label}</span>
                    </Link>
                  );
                })}
              </div>

              {/* الأقسام */}
              <div>
                <div className="px-4 mb-2">
                  <h3 className={`text-xs font-black tracking-wider uppercase ${
                    isDark ? 'text-gray-500' : 'text-slate-400'
                  }`}>الأقسام</h3>
                </div>
                <div className="flex flex-col gap-1">
                  {categoryLinks.map((link) => {
                    const isActive = location.pathname === link.path;
                    const Icon = link.icon;
                    return (
                      <Link
                        key={link.path}
                        to={link.path}
                        onClick={onClose}
                        className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                          isActive 
                            ? 'bg-blue-600 text-white font-bold shadow-[0_0_15px_rgba(37,99,235,0.3)]' 
                            : isDark 
                              ? 'text-gray-400 hover:bg-white/5 hover:text-white' 
                              : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                        }`}
                      >
                        <Icon size={20} className={isDark ? 'text-blue-400' : 'text-blue-600'} />
                        <span>{link.label}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* المفضلة وسجل المشاهدات */}
              <div>
                <div className="px-4 mb-2">
                  <h3 className={`text-xs font-black tracking-wider uppercase ${
                    isDark ? 'text-gray-500' : 'text-slate-400'
                  }`}>أخرى</h3>
                </div>
                <div className="flex flex-col gap-1">
                  {userLinks.map((link) => {
                    const isActive = location.pathname === link.path;
                    const Icon = link.icon;
                    return (
                      <Link
                        key={link.path}
                        to={link.path}
                        onClick={onClose}
                        className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                          isActive 
                            ? 'bg-blue-600 text-white font-bold shadow-[0_0_15px_rgba(37,99,235,0.3)]' 
                            : isDark 
                              ? 'text-gray-400 hover:bg-white/5 hover:text-white' 
                              : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                        }`}
                      >
                        <Icon size={20} className={link.icon === Heart ? 'text-rose-500' : 'text-amber-500'} />
                        <span>{link.label}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* الدعم */}
              <div>
                <div className="px-4 mb-2">
                  <h3 className={`text-xs font-black tracking-wider uppercase ${
                    isDark ? 'text-gray-500' : 'text-slate-400'
                  }`}>الدعم</h3>
                </div>
                <div className="flex flex-col gap-1">
                  {supportLinks.map((link) => {
                    const isActive = location.pathname === link.path;
                    const Icon = link.icon;
                    return (
                      <Link
                        key={link.path}
                        to={link.path}
                        onClick={onClose}
                        className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                          isActive 
                            ? 'bg-blue-600 text-white font-bold shadow-[0_0_15px_rgba(37,99,235,0.3)]' 
                            : isDark 
                              ? 'text-gray-400 hover:bg-white/5 hover:text-white' 
                              : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                        }`}
                      >
                        <Icon size={20} className={link.color} />
                        <span>{link.label}</span>
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* الإعدادات */}
              <div className="pt-4 border-t border-dashed border-white/10">
                <Link
                  to="/account"
                  onClick={onClose}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                    location.pathname === '/account'
                      ? 'bg-blue-600 text-white font-bold shadow-[0_0_15px_rgba(37,99,235,0.3)]'
                      : isDark
                        ? 'text-gray-300 bg-white/5 hover:bg-white/10 hover:text-white'
                        : 'text-slate-700 bg-slate-100 hover:bg-slate-200 hover:text-slate-950'
                  }`}
                >
                  <Settings size={20} className="animate-spin-slow" />
                  <span>الإعدادات</span>
                </Link>
              </div>

            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
