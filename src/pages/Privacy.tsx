import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Shield, Lock, Eye, FileWarning, ArrowRight, Baby, UserCheck, MessageSquare } from 'lucide-react';
import { useAppContext } from '../context/AppContext';

export default function Privacy() {
  const navigate = useNavigate();
  const { theme } = useAppContext();
  const isDark = theme === 'dark';

  const sections = [
    {
      title: 'جمع المعلومات الشخصية',
      icon: UserCheck,
      content: <span>نحن في BCN+ MEDIA نحترم خصوصيتك تماماً. نود التأكيد على أننا لا نقوم بجمع أو تخزين أي معلومات شخصية حساسة أو خاصة عن المستخدمين. البيانات التي يتم استخدامها تقتصر على تفضيلات المشاهدة وسجل المشاهدة الخاص بك، والتي يتم تخزينها محلياً في متصفحك لضمان تجربة مستخدم سلسة وفقاً لـ <Link to="/terms" className="text-blue-500 hover:underline">شروط الاستخدام</Link>.</span>
    },
    {
      title: 'محتوى آمن للأطفال',
      icon: Baby,
      content: <span>نحن نولي اهتماماً خاصاً بقسم الأطفال. جميع المحتويات المتوفرة في <Link to="/category/kids" className="text-blue-500 hover:underline">"عالم الأطفال"</Link> هي محتويات نظيفة، هادفة، ومختارة بعناية لتناسب القيم الأسرية. نحن لا نجمع أي بيانات من الأطفال، ونوفر بيئة مشاهدة آمنة تماماً تتيح للآباء الاطمئنان أثناء استخدام أطفالهم للمنصة.</span>
    },
    {
      title: 'استخدام وتخزين البيانات',
      icon: Lock,
      content: <span>تُستخدم البيانات المخزنة محلياً (مثل قائمة المفضلات وسجل المشاهدة) فقط لتحسين تجربتك الشخصية داخل الموقع. يمكنك في أي وقت مسح هذه البيانات بالكامل من خلال إعدادات حسابك في صفحة <Link to="/privacy-and-security" className="text-blue-500 hover:underline">"الخصوصية والأمان"</Link> المتوفرة في <Link to="/account" className="text-blue-500 hover:underline">قسم الحساب</Link>.</span>
    },
    {
      title: 'الروابط الخارجية والطرف الثالث',
      icon: FileWarning,
      content: <span>قد تحتوي منصتنا على روابط لمواقع خارجية. نحن غير مسؤولين عن ممارسات الخصوصية لهذه المواقع. ننصحك بقراءة سياسة الخصوصية الخاصة بكل موقع تزوره، كما نرحب باستفساراتك عبر <Link to="/contact" className="text-blue-500 hover:underline">صفحة التواصل</Link>.</span>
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
        <div className="w-20 h-20 bg-blue-500/10 text-blue-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <Shield size={40} />
        </div>
        <h1 className={`text-3xl md:text-5xl font-black mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>سياسة الخصوصية</h1>
        <p className={isDark ? 'text-gray-400' : 'text-slate-500'}>يلتزم موقع BCN+ MEDIA بحماية خصوصيتك وضمان بيئة آمنة وهادفة لجميع أفراد الأسرة.</p>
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
              <section.icon className="text-blue-400" size={28} />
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
          isDark ? 'bg-blue-600/10 border-blue-500/20' : 'bg-blue-50 border-blue-100'
        }`}
      >
        <h3 className={`text-xl font-bold mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>هل لديك أي استفسار؟</h3>
        <p className={`mb-6 ${isDark ? 'text-gray-300' : 'text-slate-600'}`}>إذا كان لديك أي أسئلة حول سياسة الخصوصية الخاصة بنا، يسعدنا تواصلك معنا.</p>
        <Link 
          to="/contact" 
          className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-bold px-8 py-3 rounded-xl transition-all shadow-lg active:scale-95"
        >
          <MessageSquare size={20} />
          تواصل معنا
        </Link>
      </motion.div>
    </div>
  );
}
