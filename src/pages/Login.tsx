import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAppContext } from '../context/AppContext';
import { useNavigate, useLocation } from 'react-router-dom';
import { Chrome, User, Mail, Calendar, ArrowRight, UserPlus, LogIn } from 'lucide-react';

export default function Login() {
  const { login, theme, loginWithGoogle } = useAppContext();
  const navigate = useNavigate();
  const location = useLocation();
  
  const [isSignUp, setIsSignUp] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [dob, setDob] = useState('');
  const [error, setError] = useState('');

  const isDark = theme === 'dark';

  const calculateAge = (birthday: string) => {
    const ageDifMs = Date.now() - new Date(birthday).getTime();
    const ageDate = new Date(ageDifMs);
    return Math.abs(ageDate.getUTCFullYear() - 1970);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) {
      setError('الرجاء إدخال جميع الحقول المطلوبة.');
      return;
    }
    if (!email.includes('@')) {
      setError('الرجاء إدخال بريد إلكتروني صحيح.');
      return;
    }
    
    let age;
    if (isSignUp) {
      if (!dob) {
        setError('الرجاء إدخال تاريخ الميلاد.');
        return;
      }
      age = calculateAge(dob);
    }
    
    login(name.trim(), email.trim(), dob || undefined, age);
    
    const origin = (location.state as any)?.from?.pathname || '/';
    navigate(origin);
  };

  const handleGoogleLogin = () => {
    loginWithGoogle();
  };

  return (
    <div className={`min-h-screen transition-colors duration-500 flex items-center justify-center p-4 ${
      isDark ? 'bg-[#0a0f1a]' : 'bg-slate-50'
    }`}>
      {/* Background Decor */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className={`absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full blur-[120px] opacity-20 ${isDark ? 'bg-blue-600' : 'bg-blue-400'}`}></div>
        <div className={`absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full blur-[120px] opacity-20 ${isDark ? 'bg-indigo-600' : 'bg-indigo-400'}`}></div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`w-full max-w-md relative z-10 overflow-hidden rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.1)] border ${
          isDark ? 'bg-[#121826]/80 backdrop-blur-xl border-white/5' : 'bg-white/80 backdrop-blur-xl border-slate-200'
        }`}
        dir="rtl"
      >
        <div className="p-8 sm:p-10">
          <div className="text-center mb-10">
            <motion.img 
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              src="/logo.png" 
              alt="Logo" 
              className="h-16 mx-auto mb-6 drop-shadow-xl"
              onError={(e) => {
                // Fallback if logo.png doesn't exist or fails
                (e.target as HTMLImageElement).src = 'https://bcnplus.media/wp-content/uploads/2023/07/BCN-MEDIA-LOGO-WHITE.png';
              }}
            />
            <h1 className={`text-3xl font-black tracking-tight ${isDark ? 'text-white' : 'text-slate-900'}`}>
              {isSignUp ? 'إنشاء حساب جديد' : 'مرحباً بك مجدداً'}
            </h1>
            <p className={`text-sm mt-3 font-medium ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
              {isSignUp ? 'انضم إلينا واستمتع بأفضل تجربة مشاهدة' : 'قم بتسجيل الدخول للوصول إلى مكتبتك الخاصة'}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-4">
              <div className="relative group">
                <User className={`absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors ${
                  isDark ? 'text-gray-500 group-focus-within:text-blue-400' : 'text-slate-400 group-focus-within:text-blue-500'
                }`} />
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="اسم المستخدم"
                  className={`w-full pr-12 pl-4 py-4 rounded-2xl text-sm font-medium border focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all ${
                    isDark 
                      ? 'bg-white/5 border-white/10 text-white placeholder-gray-500 hover:bg-white/10' 
                      : 'bg-slate-50 border-slate-200 text-slate-950 placeholder-slate-400 hover:bg-slate-100'
                  }`}
                />
              </div>

              <div className="relative group">
                <Mail className={`absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors ${
                  isDark ? 'text-gray-500 group-focus-within:text-blue-400' : 'text-slate-400 group-focus-within:text-blue-500'
                }`} />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="البريد الإلكتروني"
                  className={`w-full pr-12 pl-4 py-4 rounded-2xl text-sm font-medium border focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all ${
                    isDark 
                      ? 'bg-white/5 border-white/10 text-white placeholder-gray-500 hover:bg-white/10' 
                      : 'bg-slate-50 border-slate-200 text-slate-950 placeholder-slate-400 hover:bg-slate-100'
                  }`}
                />
              </div>

              <AnimatePresence mode='wait'>
                {isSignUp && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="relative group overflow-hidden"
                  >
                    <Calendar className={`absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors ${
                      isDark ? 'text-gray-500 group-focus-within:text-blue-400' : 'text-slate-400 group-focus-within:text-blue-500'
                    }`} />
                    <input 
                      type="date" 
                      value={dob}
                      onChange={(e) => setDob(e.target.value)}
                      className={`w-full pr-12 pl-4 py-4 rounded-2xl text-sm font-medium border focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-all ${
                        isDark 
                          ? 'bg-white/5 border-white/10 text-white [color-scheme:dark] hover:bg-white/10' 
                          : 'bg-slate-50 border-slate-200 text-slate-950 hover:bg-slate-100'
                      }`}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {error && (
              <motion.p 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-xs text-red-500 font-bold bg-red-500/10 p-4 rounded-2xl text-center"
              >
                {error}
              </motion.p>
            )}

            <button 
              type="submit"
              className="w-full py-4 bg-blue-600 hover:bg-blue-500 active:scale-[0.98] text-white rounded-2xl font-bold text-base shadow-xl shadow-blue-500/20 transition-all flex items-center justify-center gap-2 group"
            >
              {isSignUp ? 'إنشاء الحساب' : 'تسجيل الدخول'}
              <ArrowRight size={18} className="mr-1 group-hover:translate-x-[-4px] transition-transform" />
            </button>
          </form>

          <div className="relative my-8">
            <div className={`absolute inset-0 flex items-center ${isDark ? 'opacity-10' : 'opacity-20'}`}>
              <div className="w-full border-t border-current"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className={`px-4 ${isDark ? 'bg-[#121826] text-gray-500' : 'bg-white text-slate-400'}`}>أو عن طريق</span>
            </div>
          </div>

          <button 
            onClick={handleGoogleLogin}
            type="button"
            className={`w-full py-4 rounded-2xl font-bold text-sm border transition-all flex items-center justify-center gap-3 ${
              isDark 
                ? 'bg-white/5 border-white/10 text-white hover:bg-white/10 active:scale-[0.98]' 
                : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 active:scale-[0.98]'
            }`}
          >
            <Chrome size={20} className="text-blue-500" />
            التسجيل عن طريق Google
          </button>

          <div className="mt-8 text-center">
            <button 
              onClick={() => {
                setIsSignUp(!isSignUp);
                setError('');
              }}
              className={`text-sm font-bold flex items-center justify-center gap-2 mx-auto transition-colors ${
                isDark ? 'text-gray-400 hover:text-white' : 'text-slate-500 hover:text-blue-600'
              }`}
            >
              {isSignUp ? (
                <>
                  <LogIn size={16} />
                  لديك حساب بالفعل؟ سجل دخولك
                </>
              ) : (
                <>
                  <UserPlus size={16} />
                  ليس لديك حساب؟ أنشئ حساباً جديداً
                </>
              )}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
