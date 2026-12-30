import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, X, Play } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';

export default function SearchModal({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const { library, theme } = useAppContext();
  const isDark = theme === 'dark';

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  const allMedia = library ? [
    ...(library.movies || []),
    ...(library.series || []),
    ...(library.kids || []),
    ...(library.documentary || []),
    ...(library.islamic || [])
  ] : [];

  // Deduplicate by ID
  const uniqueMedia = Array.from(new Map(allMedia.map(item => [item.id, item])).values());

  const results = uniqueMedia.filter(m => 
    m.title.toLowerCase().includes(query.toLowerCase()) || 
    m.info?.description?.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-[80]"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            dir="rtl"
            className={`fixed inset-x-4 top-10 md:top-24 max-w-2xl md:mx-auto z-[90] rounded-2xl border transition-colors duration-300 overflow-hidden shadow-[0_10px_50px_rgba(0,0,0,0.3)] flex flex-col ${
              isDark 
                ? 'bg-[#121826]/95 border-white/10 text-white' 
                : 'bg-white/95 border-slate-200/80 text-slate-800'
            }`}
          >
            <div className={`p-4 border-b flex items-center gap-3 transition-colors duration-300 ${
              isDark ? 'border-white/10' : 'border-slate-100'
            }`}>
              <Search className={isDark ? 'text-gray-400' : 'text-slate-400'} size={24} />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="ابحث عن فيلم، مسلسل..."
                className={`flex-1 bg-transparent border-none outline-none text-lg placeholder-gray-500 ${
                  isDark ? 'text-white' : 'text-slate-800'
                }`}
              />
              <button onClick={onClose} className={`transition-colors ${
                isDark ? 'text-gray-400 hover:text-white' : 'text-slate-400 hover:text-slate-800'
              }`}>
                <X size={24} />
              </button>
            </div>
            
            <div className="max-h-[60vh] overflow-y-auto p-2">
              {query.trim() === '' ? (
                <div className={`p-8 text-center ${isDark ? 'text-gray-500' : 'text-slate-400'}`}>
                  اكتب للبحث...
                </div>
              ) : results.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {results.map((item) => (
                    <div 
                      key={item.id}
                      onClick={() => { onClose(); navigate(`/movie/${item.id}`); }}
                      className={`flex items-center gap-4 p-2 rounded-xl cursor-pointer transition-colors ${
                        isDark ? 'hover:bg-white/5' : 'hover:bg-slate-50'
                      }`}
                    >
                      <img src={item.cover || null} alt={item.title} className="w-16 h-24 object-cover rounded-lg shadow-md" referrerPolicy="no-referrer" />
                      <div>
                        <h4 className={`font-bold transition-colors duration-300 ${
                          isDark ? 'text-white' : 'text-slate-800'
                        }`}>{item.title}</h4>
                        <p className={`text-sm mt-1 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>{item.info?.year} • {item.info?.rating}</p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className={`p-8 text-center ${isDark ? 'text-gray-500' : 'text-slate-400'}`}>
                  لا توجد نتائج لـ "{query}"
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
