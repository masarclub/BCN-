import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  User, Settings, Shield, LogOut, Check, Edit3, Moon, Sun, 
  Languages, Play, Trash2, ArrowRight, UserPlus, AlertTriangle, 
  ShieldCheck, Eye, EyeOff, Tv, Film, Info 
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAppContext } from '../context/AppContext';

export default function Account() {
  const navigate = useNavigate();
  const { 
    user, updateAccountName, deleteAccount, logout, login,
    theme, toggleTheme, playerSettings, updatePlayerSettings,
    clearHistory, favorites
  } = useAppContext();

  // Settings states
  const [isEditingName, setIsEditingName] = useState(false);
  const [tempName, setTempName] = useState(user?.name || '');
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const isDark = theme === 'dark';

  const handleSaveName = (e: React.FormEvent) => {
    e.preventDefault();
    if (tempName.trim()) {
      updateAccountName(tempName.trim());
      setIsEditingName(false);
    }
  };

  const [showClearDataModal, setShowClearDataModal] = useState(false);

  const handleConfirmClearData = () => {
    clearHistory();
    setShowClearDataModal(false);
  };

  // AuthGuard ensures user is present, so we can safely assume it's not null here
  if (!user) return null;

  return (
    <div className={`min-h-screen transition-colors duration-300 pt-6 md:pt-8 pb-20 px-4 md:px-6`} dir="rtl">
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8 md:mb-12">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3.5"
          >
            <Settings className={`w-8 h-8 md:w-11 md:h-11 shrink-0 text-blue-500`} />
            <div className={`h-8 md:h-11 w-1.5 rounded-full shrink-0 bg-blue-600`} />
            <h1 className={`text-3xl md:text-5xl font-black transition-colors duration-300 ${
              isDark ? 'text-white' : 'text-slate-900'
            }`}>
              الإعدادات
            </h1>
          </motion.div>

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

        <div className="max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
          {/* Main Settings Page */}
            <motion.div
              key="main-settings"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-6"
            >
              {/* Account Header */}
              <div className={`p-6 md:p-8 rounded-3xl border flex flex-col sm:flex-row items-center gap-6 relative overflow-hidden transition-all ${
                isDark 
                  ? 'bg-[#121826] border-white/5 shadow-2xl shadow-black/30' 
                  : 'bg-white border-slate-200 shadow-xl shadow-slate-100/40'
              }`}>
                {/* Visual Accent */}
                <div className="absolute top-0 right-0 w-24 h-24 bg-blue-600/10 rounded-full blur-2xl pointer-events-none" />

                {/* Avatar */}
                <div className="w-20 h-20 bg-gradient-to-tr from-blue-600 to-indigo-500 rounded-full flex items-center justify-center text-white text-3xl font-black shadow-lg shadow-blue-500/20 ring-4 ring-blue-500/10">
                  {user.name.charAt(0).toUpperCase()}
                </div>

                {/* Account details or dynamic name edit form */}
                <div className="flex-grow text-center sm:text-right">
                  {isEditingName ? (
                    <form onSubmit={handleSaveName} className="flex flex-col sm:flex-row items-center gap-2 mt-2">
                      <input
                        type="text"
                        value={tempName}
                        onChange={(e) => setTempName(e.target.value)}
                        className={`px-3 py-2 rounded-xl text-sm font-bold border focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-auto ${
                          isDark 
                            ? 'bg-white/5 border-white/10 text-white' 
                            : 'bg-slate-50 border-slate-200 text-slate-950'
                        }`}
                        autoFocus
                      />
                      <div className="flex gap-2 w-full sm:w-auto mt-2 sm:mt-0">
                        <button
                          type="submit"
                          className="flex-grow sm:flex-none px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-all"
                        >
                          <Check size={14} />
                          <span>حفظ</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => { setIsEditingName(false); setTempName(user.name); }}
                          className={`flex-grow sm:flex-none px-4 py-2 rounded-xl text-xs font-bold border ${
                            isDark ? 'bg-white/5 border-white/10 text-gray-300' : 'bg-slate-100 border-slate-200 text-slate-600'
                          }`}
                        >
                          إلغاء
                        </button>
                      </div>
                    </form>
                  ) : (
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <div className="flex items-center justify-center sm:justify-start gap-2.5">
                          <h1 className={`text-xl md:text-2xl font-black ${isDark ? 'text-white' : 'text-slate-900'}`}>
                            {user.name}
                          </h1>
                          <button 
                            onClick={() => setIsEditingName(true)}
                            className={`p-1.5 rounded-lg transition-all ${
                              isDark ? 'hover:bg-white/5 text-gray-400 hover:text-blue-400' : 'hover:bg-slate-100 text-slate-500 hover:text-blue-600'
                            }`}
                            title="تعديل الإسم"
                          >
                            <Edit3 size={16} />
                          </button>
                        </div>
                        <p className={`text-xs md:text-sm mt-1 font-semibold ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>
                          {user.email}
                        </p>
                        {user.dob && (
                          <div className={`mt-2 flex items-center justify-center sm:justify-start gap-4 text-[10px] font-bold ${isDark ? 'text-blue-400/80' : 'text-blue-600/80'}`}>
                            <span className="bg-blue-500/10 px-2 py-0.5 rounded-md flex items-center gap-1 uppercase">
                              تاريخ الميلاد: {user.dob}
                            </span>
                            <span className="bg-blue-500/10 px-2 py-0.5 rounded-md flex items-center gap-1 uppercase">
                              العمر: {user.age} سنة
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* General App Settings */}
              <div className={`p-6 md:p-8 rounded-3xl border space-y-6 ${
                isDark ? 'bg-[#121826] border-white/5 shadow-xl' : 'bg-white border-slate-200 shadow-md'
              }`}>
                <h3 className={`text-xs font-black tracking-wider uppercase border-r-2 pr-2.5 ${
                  isDark ? 'text-gray-400 border-blue-500' : 'text-slate-500 border-blue-600'
                }`}>
                  الإعدادات العامة
                </h3>

                {/* Theme Selector */}
                <div className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      isDark ? 'bg-yellow-500/10 text-yellow-500' : 'bg-amber-50 text-amber-600'
                    }`}>
                      {isDark ? <Sun size={20} /> : <Moon size={20} />}
                    </div>
                    <div>
                      <h4 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>مظهر التطبيق</h4>
                      <p className={`text-[11px] ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>التبديل بين الوضع الداكن والفاتح</p>
                    </div>
                  </div>

                  <button
                    onClick={toggleTheme}
                    className={`relative w-14 h-7 rounded-full p-1 transition-colors duration-300 focus:outline-none ${
                      isDark ? 'bg-blue-600' : 'bg-slate-300'
                    }`}
                  >
                    <motion.div
                      layout
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                      className={`w-5 h-5 rounded-full bg-white shadow-md flex items-center justify-center ${
                        isDark ? 'mr-7' : 'mr-0'
                      }`}
                    >
                      {isDark ? <Sun size={10} className="text-yellow-500" /> : <Moon size={10} className="text-slate-800" />}
                    </motion.div>
                  </button>
                </div>

                {/* Language (Arabic only) */}
                <div className="flex items-center justify-between py-2 border-t border-dashed border-white/5">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      isDark ? 'bg-blue-500/10 text-blue-400' : 'bg-blue-50 text-blue-600'
                    }`}>
                      <Languages size={20} />
                    </div>
                    <div>
                      <h4 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>لغة التطبيق</h4>
                      <p className={`text-[11px] ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>يمكنك تغيير اللغة (language) بسهولة</p>
                    </div>
                  </div>

                  <div className={`px-4 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 border ${
                    isDark ? 'bg-white/5 border-white/10 text-gray-300' : 'bg-slate-50 border-slate-200 text-slate-700'
                  }`}>
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span>العربية</span>
                  </div>
                </div>
              </div>

              {/* Player Settings */}
              <div className={`p-6 md:p-8 rounded-3xl border space-y-6 ${
                isDark ? 'bg-[#121826] border-white/5 shadow-xl' : 'bg-white border-slate-200 shadow-md'
              }`}>
                <h3 className={`text-xs font-black tracking-wider uppercase border-r-2 pr-2.5 ${
                  isDark ? 'text-gray-400 border-blue-500' : 'text-slate-500 border-blue-600'
                }`}>
                  إعدادات مشغل البث
                </h3>

                {/* Autoplay Toggle */}
                <div className="flex items-center justify-between py-2">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      playerSettings.autoplay
                        ? isDark ? 'bg-blue-500/10 text-blue-400' : 'bg-blue-50 text-blue-600'
                        : 'bg-white/5 text-gray-400'
                    }`}>
                      <Play size={20} fill={playerSettings.autoplay ? "currentColor" : "none"} />
                    </div>
                    <div>
                      <h4 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>التشغيل التلقائي</h4>
                      <p className={`text-[11px] ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>يبدأ تشغيل الفيلم مباشرة عند النقر عليه ودخول صفحة التفاصيل</p>
                    </div>
                  </div>

                  <button
                    onClick={() => updatePlayerSettings({ autoplay: !playerSettings.autoplay })}
                    className={`relative w-14 h-7 rounded-full p-1 transition-colors duration-300 focus:outline-none ${
                      playerSettings.autoplay ? 'bg-blue-600' : 'bg-slate-300'
                    }`}
                  >
                    <motion.div
                      layout
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                      className={`w-5 h-5 rounded-full bg-white shadow-md ${
                        playerSettings.autoplay ? 'mr-7' : 'mr-0'
                      }`}
                    />
                  </button>
                </div>

                {/* Resume Watching Toggle */}
                <div className="flex items-center justify-between py-2 border-t border-dashed border-white/5">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                      playerSettings.resumeWatching
                        ? isDark ? 'bg-indigo-500/10 text-indigo-400' : 'bg-indigo-50 text-indigo-600'
                        : 'bg-white/5 text-gray-400'
                    }`}>
                      <Tv size={20} />
                    </div>
                    <div>
                      <h4 className={`text-sm font-bold ${isDark ? 'text-white' : 'text-slate-900'}`}>استكمال المشاهدة</h4>
                      <p className={`text-[11px] ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>يكمل تشغيل الفيلم تلقائياً من الموضع الذي غادرت فيه آخر مرة</p>
                    </div>
                  </div>

                  <button
                    onClick={() => updatePlayerSettings({ resumeWatching: !playerSettings.resumeWatching })}
                    className={`relative w-14 h-7 rounded-full p-1 transition-colors duration-300 focus:outline-none ${
                      playerSettings.resumeWatching ? 'bg-blue-600' : 'bg-slate-300'
                    }`}
                  >
                    <motion.div
                      layout
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                      className={`w-5 h-5 rounded-full bg-white shadow-md ${
                        playerSettings.resumeWatching ? 'mr-7' : 'mr-0'
                      }`}
                    />
                  </button>
                </div>
              </div>

              {/* Privacy and Logout options */}
              <div className="space-y-4">
                <Link
                  to="/privacy-and-security"
                  className={`w-full flex items-center justify-between p-5 rounded-2xl border hover:scale-[1.01] transition-all text-right font-bold text-sm ${
                    isDark 
                      ? 'bg-[#121826] border-white/5 text-white hover:bg-[#151d2f]' 
                      : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50 shadow-sm'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
                      <Shield size={20} />
                    </div>
                    <div>
                      <span>الخصوصية والأمان</span>
                      <p className={`text-[10px] font-normal mt-0.5 ${isDark ? 'text-gray-400' : 'text-slate-500'}`}>سياسة الخصوصية، محو البيانات، وحذف الحساب نهائياً</p>
                    </div>
                  </div>
                  <ArrowRight size={18} className="rotate-180 text-gray-400" />
                </Link>

                <button
                  onClick={() => setShowLogoutModal(true)}
                  className={`w-full flex items-center justify-between p-5 rounded-2xl border hover:scale-[1.01] transition-all text-right font-bold text-sm ${
                    isDark 
                      ? 'bg-red-500/5 hover:bg-red-500/10 border-red-500/10 text-red-500' 
                      : 'bg-red-50/50 hover:bg-red-50 border-red-200 text-red-600 shadow-sm'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-red-500/15 text-red-500 flex items-center justify-center">
                      <LogOut size={20} />
                    </div>
                    <div>
                      <span>تسجيل الخروج</span>
                      <p className={`text-[10px] font-normal mt-0.5 ${isDark ? 'text-red-400/70' : 'text-red-500/80'}`}>تسجيل الخروج من الجلسة الحالية وحفظ البيانات</p>
                    </div>
                  </div>
                </button>
              </div>

            </motion.div>

        </AnimatePresence>
      </div>

      {/* 1. GORGEOUS LOGOUT CONFIRMATION MODAL */}
      <AnimatePresence>
        {showLogoutModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowLogoutModal(false)}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className={`relative w-full max-w-md rounded-3xl p-6 shadow-2xl border text-center ${
                isDark ? 'bg-[#121826] border-white/10 text-white' : 'bg-white border-slate-200 text-slate-800'
              }`}
            >
              {/* Premium logout visual */}
              <div className="w-16 h-16 rounded-full bg-blue-600/10 text-blue-500 border border-blue-500/20 mx-auto flex items-center justify-center mb-4">
                <LogOut size={28} className="mr-1" />
              </div>

              <h3 className={`text-xl font-black mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>تسجيل الخروج</h3>
              <p className={`text-sm leading-relaxed mb-6 ${isDark ? 'text-gray-300' : 'text-slate-600'}`}>
                هل أنت متأكد من رغبتك في تسجيل الخروج من حسابك؟ سنحتفظ بجميع بياناتك وملفاتك وسنكون بانتظار عودتك لمتابعة عروضك المفضلة!
              </p>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => { logout(); setShowLogoutModal(false); }}
                  className="flex-1 py-3 bg-blue-600 hover:bg-blue-500 active:scale-95 text-white font-bold rounded-xl text-sm transition-all shadow-lg"
                >
                  نعم، تسجيل الخروج
                </button>
                <button
                  onClick={() => setShowLogoutModal(false)}
                  className={`flex-1 py-3 font-bold rounded-xl text-sm transition-all border ${
                    isDark 
                      ? 'bg-white/5 border-white/10 hover:bg-white/10 text-gray-300' 
                      : 'bg-slate-100 border-slate-200 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  إلغاء
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {showDeleteModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowDeleteModal(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className={`relative w-full max-w-md rounded-3xl p-6 shadow-2xl border text-center ${
                isDark ? 'bg-[#121826] border-red-500/20 text-white' : 'bg-white border-red-200 text-slate-800'
              }`}
            >
              {/* Danger alert visual */}
              <div className="w-16 h-16 rounded-full bg-red-600/10 text-red-500 border border-red-500/20 mx-auto flex items-center justify-center mb-4">
                <AlertTriangle size={28} className="animate-bounce" />
              </div>

              <h3 className="text-xl font-black text-red-500 mb-2">حذف الحساب نهائياً!</h3>
              <p className={`text-xs font-bold uppercase tracking-wider mb-4 px-3 py-1 rounded-full bg-red-500/10 text-red-500 inline-block`}>
                تحذير: إجراء خطير ولا يمكن التراجع عنه
              </p>

              <p className={`text-sm leading-relaxed mb-6 ${isDark ? 'text-gray-300' : 'text-slate-600'}`}>
                بمجرد تأكيد هذا الإجراء، سيتم حذف حسابك، قائمة مفضلاتك، وكامل سجل المشاهدات والبيانات والتقدم المسجل لجميع العروض من متصفحك وقاعدة بيانات الجلسة بشكل نهائي وكامل وسيتم تسجيل خروجك تلقائياً.
              </p>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => { deleteAccount(); setShowDeleteModal(false); }}
                  className="flex-1 py-3 bg-red-600 hover:bg-red-500 active:scale-95 text-white font-bold rounded-xl text-sm transition-all shadow-lg"
                >
                  تأكيد الحذف النهائي
                </button>
                <button
                  onClick={() => setShowDeleteModal(false)}
                  className={`flex-1 py-3 font-bold rounded-xl text-sm transition-all border ${
                    isDark 
                      ? 'bg-white/5 border-white/10 hover:bg-white/10 text-gray-300' 
                      : 'bg-slate-100 border-slate-200 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  إلغاء وتراجع
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 3. CONFIRM DATA DELETION MODAL */}
      <AnimatePresence>
        {showClearDataModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowClearDataModal(false)}
              className="fixed inset-0 bg-black/70 backdrop-blur-sm"
            />
            
            <motion.div
              initial={{ scale: 0.95, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 20 }}
              className={`relative w-full max-w-md rounded-3xl p-6 shadow-2xl border text-center ${
                isDark ? 'bg-[#121826] border-white/10 text-white' : 'bg-white border-slate-200 text-slate-800'
              }`}
            >
              <div className="w-16 h-16 rounded-full bg-orange-500/10 text-orange-500 border border-orange-500/20 mx-auto flex items-center justify-center mb-4">
                <Trash2 size={28} />
              </div>

              <h3 className={`text-xl font-black mb-2 ${isDark ? 'text-white' : 'text-slate-900'}`}>محو جميع البيانات</h3>
              <p className={`text-sm leading-relaxed mb-6 ${isDark ? 'text-gray-300' : 'text-slate-600'}`}>
                هل أنت متأكد من رغبتك في محو سجل المشاهدة وملفات الكاش بالكامل؟ لن تتمكن من استرجاع هذا السجل مجدداً بعد محوه.
              </p>

              <div className="flex items-center gap-3">
                <button
                  onClick={handleConfirmClearData}
                  className="flex-1 py-3 bg-orange-500 hover:bg-orange-600 active:scale-95 text-white font-bold rounded-xl text-sm transition-all shadow-lg"
                >
                  تأكيد المحو
                </button>
                <button
                  onClick={() => setShowClearDataModal(false)}
                  className={`flex-1 py-3 font-bold rounded-xl text-sm transition-all border ${
                    isDark 
                      ? 'bg-white/5 border-white/10 hover:bg-white/10 text-gray-300' 
                      : 'bg-slate-100 border-slate-200 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  إلغاء
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
      </div>
    </div>
  );
}
