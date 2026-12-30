import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, Trash2, AlertTriangle, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAppContext } from '../context/AppContext';

export default function PrivacyAndSecurity() {
  const navigate = useNavigate();
  const { theme, clearHistory, deleteAccount } = useAppContext();
  const isDark = theme === 'dark';
  
  const [showClearDataModal, setShowClearDataModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const handleConfirmClearData = () => {
    clearHistory();
    setShowClearDataModal(false);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 pt-20 pb-20 px-4 md:px-6`} dir="rtl">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className={`p-6 md:p-8 rounded-3xl border space-y-6 ${
            isDark ? 'bg-[#121826] border-white/5 text-white shadow-2xl' : 'bg-white border-slate-200 text-slate-800 shadow-lg'
          }`}
        >
          {/* Privacy Header */}
          <div className="flex items-center justify-between border-b border-white/5 pb-4">
            <div className="flex items-center gap-3">
              <button 
                onClick={() => navigate('/account')}
                className={`w-9 h-9 rounded-full flex items-center justify-center border transition-all ${
                  isDark ? 'bg-white/5 border-white/10 text-white hover:bg-white/10' : 'bg-slate-100 border-slate-200 text-slate-800 hover:bg-slate-200'
                }`}
              >
                <ArrowRight size={18} />
              </button>
              <h2 className="text-lg font-black flex items-center gap-2">
                <Shield className="text-emerald-500" size={22} />
                <span>الخصوصية والأمان</span>
              </h2>
            </div>
          </div>

          {/* Privacy policy detail description */}
          <div className={`text-xs md:text-sm leading-relaxed space-y-4 max-h-80 overflow-y-auto pl-2 scrollbar-thin ${
            isDark ? 'text-gray-300' : 'text-slate-600'
          }`}>
            <p className="font-bold">سياسة الخصوصية لـ BCN+ Media:</p>
            <p>1. نحن نلتزم بحماية خصوصية بياناتك ومعلوماتك المحلية. يتم تخزين جميع التفضيلات الخاصة بك (المفضلة، سجل المشاهدة، وتفضيلات المشغل والوضع) محلياً وبشكل آمن تماماً داخل متصفحك الخاص.</p>
            <p>2. لا نقوم بمشاركة أي معلومات مع أي جهات خارجية، وتظل هذه البيانات خاضعة لتحكمك الكامل حيث يمكنك مسحها أو تعديلها في أي وقت من إعدادات المتصفح أو عن طريق الأزرار المخصصة في الأسفل.</p>
            <p>3. إن استخدامك للموقع يعني موافقتك على الاحتفاظ بهذه التفضيلات لتسهيل تجربتك الترفيهية واستئناف مشاهدتك للأفلام والمسلسلات بكل سلاسة.</p>
          </div>

          {/* Bottom buttons inside privacy panel */}
          <div className="border-t border-dashed border-white/5 pt-6 space-y-4">
            <div className="flex flex-col sm:flex-row gap-3">
              {/* Clear Data */}
              <button
                onClick={() => setShowClearDataModal(true)}
                className={`flex-1 py-3 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all border ${
                  isDark 
                    ? 'bg-white/5 border-white/10 hover:bg-white/10 text-white' 
                    : 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-slate-200'
                }`}
              >
                <Trash2 size={16} className="text-orange-500" />
                <span>محو جميع البيانات</span>
              </button>

              {/* Delete Account */}
              <button
                onClick={() => setShowDeleteModal(true)}
                className="flex-1 py-3 px-4 bg-red-600/10 hover:bg-red-600 text-red-500 hover:text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all border border-red-500/20 shadow-md"
              >
                <AlertTriangle size={16} />
                <span>حذف الحساب بشكل نهائي</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Confirmation Modals */}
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
                  onClick={() => { deleteAccount(); setShowDeleteModal(false); navigate('/'); }}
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
    </div>
  );
}
