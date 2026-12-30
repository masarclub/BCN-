import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'motion/react';
import { Info, Play, Users, Globe, Shield, ArrowRight } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export default function About() {
  const navigate = useNavigate();
  const { theme } = useAppContext();
  const isDark = theme === 'dark';

  const stats = [
    { label: 'أكثر من', value: '10,000+', desc: 'ساعة من المحتوى', icon: Play },
    { label: 'أكثر من', value: '2M+', desc: 'مستخدم نشط', icon: Users },
    { label: 'متوفر في', value: '50+', desc: 'دولة حول العالم', icon: Globe },
    { label: 'نسبة', value: '100%', desc: 'أمان وموثوقية', icon: Shield },
  ];

  return (
    <div className={`min-h-screen transition-colors duration-300 pt-6 md:pt-8 pb-12 px-4 md:px-6 max-w-5xl mx-auto`} dir="rtl">
      {/* Back button */}
      <div className="flex justify-end mb-6">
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
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16 relative"
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-500/20 blur-3xl rounded-full" />
        <h1 className="text-4xl md:text-6xl font-black mb-6 tracking-tighter relative z-10 text-transparent bg-clip-text bg-gradient-to-l from-blue-400 to-purple-500">
          من نحن
        </h1>
        <p className={`max-w-2xl mx-auto text-lg md:text-xl leading-relaxed relative z-10 ${
          isDark ? 'text-gray-400' : 'text-slate-600'
        }`}>
          نحن منصة BCN+ MEDIA، رائدة في تقديم المحتوى الترفيهي والتعليمي الهادف. نسعى دائماً لتقديم أفضل تجربة مشاهدة تناسب جميع أفراد العائلة العربية.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
        {stats.map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className={`p-6 rounded-3xl border text-center group transition-colors duration-300 ${
              isDark ? 'bg-[#1e293b] border-white/5 hover:bg-[#1e293b]/80' : 'bg-white border-slate-200/80 shadow-md hover:bg-slate-50'
            }`}
          >
            <div className="w-16 h-16 mx-auto bg-blue-500/10 text-blue-500 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <stat.icon size={32} />
            </div>
            <p className={`text-sm mb-1 ${isDark ? 'text-gray-500' : 'text-slate-400'}`}>{stat.label}</p>
            <h3 className={`text-3xl font-black mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>{stat.value}</h3>
            <p className={isDark ? 'text-gray-400' : 'text-slate-600'}>{stat.desc}</p>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className={`rounded-3xl p-8 md:p-12 border shadow-2xl relative overflow-hidden transition-colors duration-300 ${
          isDark ? 'bg-[#1e293b] border-white/5' : 'bg-white border-slate-200'
        }`}
      >
        <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-br from-blue-500/5 to-transparent pointer-events-none" />
        
        <h2 className={`text-3xl font-bold mb-6 flex items-center gap-3 ${isDark ? 'text-white' : 'text-slate-950'}`}>
          <Info className="text-blue-500" />
          رؤيتنا
        </h2>
        <div className={`space-y-6 leading-relaxed text-lg ${isDark ? 'text-gray-300' : 'text-slate-700'}`}>
          <p>
            نسعى في BCN+ MEDIA إلى أن نكون الوجهة الرائدة في العالم العربي للمحتوى الرقمي الهادف، من خلال تقديم تجربة مشاهدة متكاملة تجمع بين الترفيه الراقي والقيم الهادفة، ضمن مكتبة متنوعة تضم الأفلام، والمسلسلات، والبرامج الوثائقية.
          </p>
          <p>
            انطلقت BCN+ MEDIA انطلاقًا من رؤية تهدف إلى إثراء المحتوى العربي الرقمي، وتوفير منصة حديثة وآمنة تناسب جميع أفراد الأسرة. ونحرص على تقديم محتوى عالي الجودة، مع تجربة استخدام سريعة وسلسة، مصممة لتعمل بكفاءة على مختلف الأجهزة، بما يضمن للمستخدمين مشاهدة ممتعة ومريحة في أي وقت ومن أي مكان.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
