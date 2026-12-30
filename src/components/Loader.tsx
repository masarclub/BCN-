import React from 'react';
import { motion } from 'motion/react';
import Logo from './Logo';
import { useAppContext } from '../context/AppContext';

export default function Loader() {
  const { theme } = useAppContext();
  const isDark = theme === 'dark';

  return (
    <div className={`fixed inset-0 ${isDark ? 'bg-[#0a0f1a]' : 'bg-white'} z-[100] flex items-center justify-center`}>
      <div className="relative flex flex-col items-center gap-6">
        <Logo size="xl" />
        
        <div className="flex gap-2">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className={`w-3 h-3 rounded-full ${isDark ? 'bg-blue-500' : 'bg-slate-800'}`}
              animate={{
                scale: [1, 1.5, 1],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 1,
                repeat: Infinity,
                delay: i * 0.2,
                ease: "easeInOut"
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
