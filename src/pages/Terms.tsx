import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { FileText, AlertCircle, CheckCircle, Shield, ArrowRight, MessageSquare, ExternalLink } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export default function Terms() {
  const navigate = useNavigate();
  const { theme } = useAppContext();
  const isDark = theme === 'dark';

  const sections = [
    {
      title: 'قبول الشروط',
      icon: CheckCircle,
      content: <span>باستخدامك لمنصة BCN+ MEDIA، فإنك تقر بأنك قرأت وفهمت ووافقت على الالتزام بشروط الاستخدام هذه. إذا كنت لا توافق على أي جزء من هذه الشروط، يرجى التوقف عن استخدام خدماتنا فوراً. يمكنك مراجعة <Link to="/privacy" className="text-purple-500 hover:underline">سياسة الخصوصية</Link> لمزيد من التفاصيل.</span>
    },
    {
      title: 'حقوق المحتوى والملكية',
      icon: Shield,
      content: <span>جميع المواد المتوفرة على BCN+ MEDIA، بما في ذلك الأفلام، المسلسلات، والبرامج الوثائقية، هي محمية بموجب حقوق الملكية الفكرية. يُمنع منعاً باتاً نسخ، توزيع، أو استغلال أي جزء من المحتوى لأغراض تجارية دون الحصول على إذن كتابي مسبق.</span>
    },
    {
      title: 'الاستخدام المشروع',
      icon: AlertCircle,
      content: <span>يجب استخدام المنصة لأغراض شخصية وغير تجارية فقط. يُمنع القيام بأي نشاط يضر بالمنصة أو مستخدميها، مثل محاولات الاختراق، أو نشر برمجيات خبيثة، أو استخدام أدوات استخراج البيانات. للمزيد من المعلومات حول محتوى الأطفال، قم بزيارة <Link to="/category/kids" className="text-purple-500 hover:underline">عالم الأطفال</Link>.</span>
    },
    {
      title: 'تعديل الخدمات والشروط',
      icon: FileText,
      content: <span>نحتفظ بالحق في تعديل أو تعليق أي جزء من الخدمة أو هذه الشروط في أي وقت. استمرارك في استخدام المنصة بعد إجراء التعديلات يعني قبولك للشروط الجديدة. يسعدنا تلقي ملاحظاتك عبر <Link to="/contact" className="text-purple-500 hover:underline">صفحة التواصل</Link>.</span>
    }
  ];

  return (
    <div className={`min-h-screen transition-colors duration-300 pt-6 md:pt-8 pb-12 px-4 md:px-6 max-w-4xl mx-auto`} dir="rtl">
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
        className="text-center mb-12"
      >
        <div className="w-20 h-20 bg-purple-500/10 text-purple-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <FileText size={40} />
        </div>
        <h1 className={`text-3xl md:text-5xl font-black mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>شروط الاستخدام</h1>
        <p className={isDark ? 'text-gray-400' : 'text-slate-500'}>تحكم هذه الشروط استخدامك لمنصة BCN+ MEDIA وخدماتها.</p>
      </motion.div>

      <div className="space-y-6 mb-12">
        {sections.map((section, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className={`rounded-2xl p-6 md:p-8 border shadow-lg transition-colors duration-300 ${
              isDark ? 'bg-[#1e293b] border-white/5' : 'bg-white border-slate-200'
            }`}
          >
            <h2 className={`text-2xl font-bold mb-4 flex items-center gap-3 ${isDark ? 'text-white' : 'text-slate-950'}`}>
              <section.icon className="text-purple-400" size={28} />
              {section.title}
            </h2>
            <div className={`leading-relaxed text-lg ${isDark ? 'text-gray-300' : 'text-slate-700'}`}>
              {section.content}
            </div>
          </motion.div>
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className={`rounded-2xl p-8 border text-center transition-colors duration-300 ${
          isDark ? 'bg-purple-600/10 border-purple-500/20' : 'bg-purple-50 border-purple-100'
        }`}
      >
        <h3 className={`text-xl font-bold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>تواصل معنا</h3>
        <p className={`mb-6 ${isDark ? 'text-gray-300' : 'text-slate-600'}`}>إذا كان لديك أي سؤال حول شروط الاستخدام، لا تتردد في مراسلتنا.</p>
        <Link 
          to="/contact" 
          className="inline-flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white font-bold px-8 py-3 rounded-xl transition-all shadow-lg active:scale-95"
        >
          <MessageSquare size={20} />
          صفحة التواصل
        </Link>
      </motion.div>
    </div>
  );
}
