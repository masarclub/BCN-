import React from 'react';
import { Shield, Info, Youtube, Instagram, FileText, MessageSquare, Facebook } from 'lucide-react';
import { Link } from 'react-router-dom';
import Logo from './Logo';
import { useAppContext } from '../context/AppContext';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const { theme } = useAppContext();
  const isDark = theme === 'dark';

  return (
    <footer className={`transition-colors duration-300 pt-16 pb-24 md:pb-12 px-6 border-t ${
      isDark ? 'bg-[#050810] border-white/5 text-white' : 'bg-white border-slate-200 text-slate-800 shadow-inner'
    }`}>
      <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Brand Info & Socials */}
        <div className="flex flex-col gap-4 items-center md:items-start text-center md:text-right">
          <Link to="/" className="group">
            <Logo size="lg" className="!items-start" />
          </Link>
          <p className={`text-sm leading-relaxed max-w-sm transition-colors duration-300 ${
            isDark ? 'text-gray-400' : 'text-slate-600'
          }`}>
            منصتك الأولى لمشاهدة أحدث الأفلام والمسلسلات بجودة عالية وبدون إعلانات مزعجة. تجربة ترفيهية لا مثيل لها.
          </p>
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mt-3">
             {/* Facebook */}
             <a 
               href="https://facebook.com/bcnplusmedia" 
               target="_blank"
               rel="noopener noreferrer"
               className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 ${
                 isDark 
                   ? 'bg-white/5 text-gray-300 hover:bg-[#1877F2] hover:text-white hover:shadow-[0_0_15px_rgba(24,119,242,0.4)]' 
                   : 'bg-slate-100 text-slate-600 hover:bg-[#1877F2] hover:text-white border border-slate-200/60 hover:border-transparent'
               }`} 
               aria-label="Facebook"
             >
               <Facebook size={18} />
             </a>

             {/* YouTube */}
             <a 
               href="https://m.youtube.com/@bcnplus" 
               target="_blank"
               rel="noopener noreferrer"
               className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 ${
                 isDark 
                   ? 'bg-white/5 text-gray-300 hover:bg-[#FF0000] hover:text-white hover:shadow-[0_0_15px_rgba(255,0,0,0.4)]' 
                   : 'bg-slate-100 text-slate-600 hover:bg-[#FF0000] hover:text-white border border-slate-200/60 hover:border-transparent'
               }`} 
               aria-label="YouTube"
             >
               <Youtube size={18} />
             </a>

             {/* Instagram */}
             <a 
               href="https://www.instagram.com/bcnplusmedia" 
               target="_blank"
               rel="noopener noreferrer"
               className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 ${
                 isDark 
                   ? 'bg-white/5 text-gray-300 hover:bg-gradient-to-tr hover:from-[#f9ce34] hover:via-[#ee2a7b] hover:to-[#6228d7] hover:text-white hover:shadow-[0_0_15px_rgba(238,42,123,0.4)]' 
                   : 'bg-slate-100 text-slate-600 hover:bg-gradient-to-tr hover:from-[#f9ce34] hover:via-[#ee2a7b] hover:to-[#6228d7] hover:text-white border border-slate-200/60 hover:border-transparent'
               }`} 
               aria-label="Instagram"
             >
               <Instagram size={18} />
             </a>

             {/* TikTok */}
             <a 
               href="https://www.tiktok.com/@bcnplus" 
               target="_blank"
               rel="noopener noreferrer"
               className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 ${
                 isDark 
                   ? 'bg-white/5 text-gray-300 hover:bg-black hover:text-white hover:shadow-[0_0_15px_rgba(255,255,255,0.1)]' 
                   : 'bg-slate-100 text-slate-600 hover:bg-black hover:text-white border border-slate-200/60 hover:border-transparent'
               }`} 
               aria-label="TikTok"
             >
               <svg className="w-[16px] h-[16px] fill-current" viewBox="0 0 448 512">
                 <path d="M448,209.91a210.06,210.06,0,0,1-122.77-39.25V349.38A162.55,162.55,0,1,1,185,188.31V278.2a74.62,74.62,0,1,0,52.23,71.18V0l88,0a121.18,121.18,0,0,0,1.86,22.17h0A122.18,122.18,0,0,0,381,102.39a121.43,121.43,0,0,0,67,20.14Z"></path>
               </svg>
             </a>

             {/* X (formerly Twitter) */}
             <a 
               href="https://x.com/bcnplusmedia" 
               target="_blank"
               rel="noopener noreferrer"
               className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 ${
                 isDark 
                   ? 'bg-white/5 text-gray-300 hover:bg-white hover:text-black hover:shadow-[0_0_15px_rgba(255,255,255,0.3)]' 
                   : 'bg-slate-100 text-slate-600 hover:bg-black hover:text-white border border-slate-200/60 hover:border-transparent'
               }`} 
               aria-label="X"
             >
               <svg className="w-[14px] h-[14px] fill-current" viewBox="0 0 512 512">
                 <path d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z"/>
               </svg>
             </a>
          </div>
        </div>

        {/* Links */}
        <div className="flex flex-col gap-4 items-center md:items-start">
          <h3 className={`text-lg font-bold mb-2 transition-colors duration-300 ${isDark ? 'text-white' : 'text-slate-900'}`}>الدعم</h3>
          <Link to="/about" className={`hover:text-blue-500 flex items-center gap-2 transition-colors ${
            isDark ? 'text-gray-400' : 'text-slate-600'
          }`}><Info size={16}/> عن الموقع</Link>
          <Link to="/privacy" className={`hover:text-blue-500 flex items-center gap-2 transition-colors ${
            isDark ? 'text-gray-400' : 'text-slate-600'
          }`}><Shield size={16}/> سياسة الخصوصية</Link>
          <Link to="/terms" className={`hover:text-blue-500 flex items-center gap-2 transition-colors ${
            isDark ? 'text-gray-400' : 'text-slate-600'
          }`}><FileText size={16}/> شروط الاستخدام</Link>
          <Link to="/contact" className={`hover:text-blue-500 flex items-center gap-2 transition-colors ${
            isDark ? 'text-gray-400' : 'text-slate-600'
          }`}><MessageSquare size={16}/> اتصل بنا</Link>
        </div>
      </div>

      <div className={`max-w-7xl mx-auto mt-16 pt-8 border-t flex flex-col items-center gap-6 ${
        isDark ? 'border-white/5' : 'border-slate-100'
      }`}>
        {/* Affiliate Logos */}
        <div className="flex gap-8 items-center justify-center flex-wrap">
           <img src="/logo1.png" alt="Logo 1" className="h-10 object-contain hover:brightness-110 transition-all" onError={(e) => { e.currentTarget.style.display = 'none'; }} referrerPolicy="no-referrer" />
           <img src="/logo2.png" alt="Logo 2" className="h-10 object-contain hover:brightness-110 transition-all" onError={(e) => { e.currentTarget.style.display = 'none'; }} referrerPolicy="no-referrer" />
           <img src="/logo3.png" alt="Logo 3" className="h-10 object-contain hover:brightness-110 transition-all" onError={(e) => { e.currentTarget.style.display = 'none'; }} referrerPolicy="no-referrer" />
        </div>
        
        <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-slate-400'}`}>
          جميع الحقوق محفوظة لدى موقع BCN+ MEDIA {currentYear}©
        </p>
      </div>
    </footer>
  );
}
