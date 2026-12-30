import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Instagram, Youtube, Mail, MessageCircle, MapPin, Phone, ArrowRight, Facebook, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';
import emailjs from '@emailjs/browser';
import { useAppContext } from '../context/AppContext';

export default function Contact() {
  const navigate = useNavigate();
  const { theme, user } = useAppContext();
  const isDark = theme === 'dark';

  const [formData, setFormData] = useState({ name: user?.name || '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [validationError, setValidationError] = useState('');
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError('');
    
    if (!formData.name.trim() || !formData.message.trim()) {
      setValidationError('يرجى التأكد من ملء جميع الحقول (الاسم والرسالة) قبل الإرسال.');
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus('idle');
    setErrorMessage('');

    // Use user-provided Service ID and Template ID, falling back to env-configured values if defined
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || 'service_s7nr3ma';
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || 'template_0rsyuwj';
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || 'FsjQPerl4VlVKRYiB';

    // Map fields so both common EmailJS defaults and custom templates get populated
    const templateParams = {
      from_name: formData.name,
      from_email: user?.email || 'authenticated-user@bcnplus.media',
      reply_to: user?.email || 'authenticated-user@bcnplus.media',
      message: formData.message,
      name: formData.name,
      email: user?.email || 'authenticated-user@bcnplus.media',
    };

    emailjs.send(serviceId, templateId, templateParams, publicKey)
      .then(() => {
        setSubmitStatus('success');
        setShowSuccessModal(true);
        setFormData({ name: user?.name || '', message: '' });
      })
      .catch((err: any) => {
        console.error('EmailJS Send Error:', err);
        setSubmitStatus('error');
        setErrorMessage(err?.text || 'حدث خطأ أثناء الإرسال. يرجى التأكد من المحاولة مجدداً.');
      })
      .finally(() => {
        setIsSubmitting(false);
      });
  };

  const socialLinks = [
    { 
      icon: () => <Facebook size={22} />, 
      href: 'https://facebook.com/bcnplusmedia', 
      label: 'فيسبوك', 
      color: 'text-[#1877F2] hover:bg-[#1877F2] hover:text-white hover:shadow-[0_0_15px_rgba(24,119,242,0.4)]', 
      bg: isDark ? 'bg-white/5 border border-white/10' : 'bg-slate-100 border border-slate-200' 
    },
    { 
      icon: () => <Youtube size={22} />, 
      href: 'https://m.youtube.com/@bcnplus', 
      label: 'يوتيوب', 
      color: 'text-[#FF0000] hover:bg-[#FF0000] hover:text-white hover:shadow-[0_0_15px_rgba(255,0,0,0.4)]', 
      bg: isDark ? 'bg-white/5 border border-white/10' : 'bg-slate-100 border border-slate-200' 
    },
    { 
      icon: () => <Instagram size={22} />, 
      href: 'https://www.instagram.com/bcnplusmedia', 
      label: 'انستغرام', 
      color: 'text-pink-500 hover:bg-gradient-to-tr hover:from-[#f9ce34] hover:via-[#ee2a7b] hover:to-[#6228d7] hover:text-white hover:shadow-[0_0_15px_rgba(238,42,123,0.4)] hover:border-transparent', 
      bg: isDark ? 'bg-white/5 border border-white/10' : 'bg-slate-100 border border-slate-200' 
    },
    { 
      icon: () => (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 448 512">
          <path d="M448,209.91a210.06,210.06,0,0,1-122.77-39.25V349.38A162.55,162.55,0,1,1,185,188.31V278.2a74.62,74.62,0,1,0,52.23,71.18V0l88,0a121.18,121.18,0,0,0,1.86,22.17h0A122.18,122.18,0,0,0,381,102.39a121.43,121.43,0,0,0,67,20.14Z"></path>
        </svg>
      ), 
      href: 'https://www.tiktok.com/@bcnplus', 
      label: 'تيك توك', 
      color: isDark ? 'text-white hover:bg-white hover:text-black' : 'text-slate-800 hover:bg-black hover:text-white hover:border-black', 
      bg: isDark ? 'bg-white/5 border border-white/10' : 'bg-slate-100 border border-slate-200' 
    },
    { 
      icon: () => (
        <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 512 512">
          <path d="M389.2 48h70.6L305.6 224.2 487 464H345L233.7 318.6 106.5 464H35.8L200.7 275.5 26.8 48H172.4L272.9 180.9 389.2 48zM364.4 421.8h39.1L151.1 88h-42L364.4 421.8z"/>
        </svg>
      ), 
      href: 'https://x.com/bcnplusmedia', 
      label: 'إكس', 
      color: isDark ? 'text-white hover:bg-white hover:text-black hover:border-white' : 'text-slate-800 hover:bg-black hover:text-white hover:border-black', 
      bg: isDark ? 'bg-white/5 border border-white/10' : 'bg-slate-100 border border-slate-200' 
    },
  ];

  return (
    <div className="pt-6 md:pt-8 pb-12 px-4 md:px-6 max-w-4xl mx-auto min-h-screen" dir="rtl">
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
        className={`rounded-3xl p-6 md:p-10 border shadow-2xl relative overflow-hidden transition-all duration-300 ${
          isDark ? 'bg-[#1e293b] border-white/5' : 'bg-white border-slate-200'
        }`}
      >
        {/* Background Decoration */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3 animate-pulse" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-pink-500/10 rounded-full blur-3xl translate-y-1/3 -translate-x-1/3 animate-pulse" />

        <div className="relative z-10 text-center mb-10">
          <h1 className={`text-3xl md:text-5xl font-bold mb-4 tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>تواصل <span className="text-blue-500">معنا</span></h1>
          <p className={`max-w-2xl mx-auto leading-relaxed ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
            يسعدنا تلقي استفساراتكم وملاحظاتكم ومقترحاتكم بكل اهتمام. سواء كانت لديكم فكرة جديدة، أو اقتراح لتطوير المنصة، أو واجهتم أي مشكلة، فإن فريق BCN+ MEDIA يرحب بتواصلكم ويحرص على تقديم الدعم والاستماع إلى آرائكم، لأن مساهماتكم هي أساس تطوير خدماتنا والارتقاء بتجربتكم.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10">
          {/* Contact Form */}
          <div>
            <form onSubmit={handleSubmit} className="space-y-6">
              <AnimatePresence>
                {validationError && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="bg-yellow-500/10 border border-yellow-500/50 text-yellow-600 dark:text-yellow-400 p-4 rounded-xl flex items-center gap-3 text-sm font-medium overflow-hidden"
                  >
                    <AlertCircle size={20} />
                    {validationError}
                  </motion.div>
                )}
              </AnimatePresence>

              <div className={`p-4 rounded-xl border ${isDark ? 'bg-blue-500/5 border-blue-500/20' : 'bg-blue-50 border-blue-100'}`}>
                <p className={`text-xs mb-1 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>سيتم إرسال الرسالة من بريدك المسجل:</p>
                <p className={`font-bold ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>{user?.email || 'authenticated-user@bcnplus.media'}</p>
              </div>
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>الاسم الكامل</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  className={`w-full border rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all ${
                    isDark ? 'bg-black/30 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                  }`}
                  placeholder="محمد أحمد"
                />
              </div>
              <div>
                <label className={`block text-sm font-medium mb-2 ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>رسالتك</label>
                <textarea
                  rows={5}
                  value={formData.message}
                  onChange={e => setFormData({ ...formData, message: e.target.value })}
                  className={`w-full border rounded-xl px-4 py-3 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all resize-none ${
                    isDark ? 'bg-black/30 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-800'
                  }`}
                  placeholder="اكتب رسالتك هنا..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all active:scale-[0.98] ${
                  isSubmitting 
                    ? 'bg-blue-500/50 cursor-not-allowed text-white/50' 
                    : 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-600/20'
                }`}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="animate-spin" size={20} />
                    <span>جاري الإرسال...</span>
                  </>
                ) : (
                  <>
                    <Send size={20} />
                    <span>إرسال الرسالة</span>
                  </>
                )}
              </button>

              {submitStatus === 'error' && (
                <div className="text-red-500 text-center text-sm font-medium bg-red-500/10 p-3 rounded-xl border border-red-500/20">
                  {errorMessage}
                </div>
              )}
            </form>
          </div>

          {/* Socials & Info */}
          <div className="flex flex-col justify-center">
            <h3 className={`text-xl font-bold mb-6 ${isDark ? 'text-white' : 'text-slate-900'}`}>معلومات التواصل</h3>
            
            <div className="space-y-6 mb-10">
              <div className={`flex items-center gap-4 ${isDark ? 'text-gray-300' : 'text-slate-700'}`}>
                <div className={`w-12 h-12 rounded-full flex items-center justify-center text-blue-500 ${
                  isDark ? 'bg-white/5' : 'bg-blue-50'
                }`}>
                  <Mail size={24} />
                </div>
                <div>
                  <p className={`text-sm ${isDark ? 'text-gray-500' : 'text-slate-400'}`}>راسلنا عبر البريد</p>
                  <a href="mailto:bcnplusmedia@gmail.com" className="font-medium hover:text-blue-500 hover:underline transition-colors">bcnplusmedia@gmail.com</a>
                </div>
              </div>
            </div>

            <h3 className={`text-xl font-bold mb-6 ${isDark ? 'text-white' : 'text-slate-900'}`}>تابعنا على</h3>
            <div className="flex flex-wrap items-center gap-4">
              {socialLinks.map((social, idx) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={idx}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${social.bg} ${social.color} hover:scale-110 active:scale-95 shadow-sm`}
                    title={social.label}
                    aria-label={social.label}
                  >
                    <IconComponent />
                  </a>
                );
              })}
            </div>

          </div>
        </div>
      </motion.div>
      {/* Success Modal */}
      <AnimatePresence>
        {showSuccessModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowSuccessModal(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className={`relative w-full max-w-md rounded-[2.5rem] p-8 text-center shadow-2xl border ${
                isDark ? 'bg-zinc-900 border-white/10' : 'bg-white border-slate-200'
              }`}
            >
              <div className="w-20 h-20 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle size={48} className="animate-in zoom-in duration-500" />
              </div>
              <h2 className={`text-2xl font-black mb-4 ${isDark ? 'text-white' : 'text-slate-900'}`}>
                تم إرسال رسالتكم بنجاح.
              </h2>
              <p className={`leading-relaxed mb-8 ${isDark ? 'text-gray-400' : 'text-slate-600'}`}>
                شكرًا لتواصلكم معنا واهتمامكم بـ BCN+ MEDIA. نُقدّر ثقتكم، وسنعمل على مراجعة رسالتكم والرد عليها في أقرب وقت ممكن.
              </p>
              <button
                onClick={() => setShowSuccessModal(false)}
                className="w-full py-4 bg-green-600 hover:bg-green-700 text-white font-black rounded-2xl transition-all shadow-lg shadow-green-600/20 active:scale-[0.98]"
              >
                حسناً
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
