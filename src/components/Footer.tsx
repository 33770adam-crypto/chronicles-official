import React from 'react';
import { 
  Flame, 
  Compass, 
  FileText, 
  Sparkles, 
  Clock, 
  ShieldCheck, 
  Heart,
  ArrowUp
} from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenSuggest: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenSuggest }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#07070a] border-t border-neutral-900 text-neutral-400 py-12 sm:py-16 text-right">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-600/30 to-amber-950/60 border border-amber-500/30 flex items-center justify-center">
                <span className="text-amber-400 font-cinematic font-bold text-lg">ذ</span>
              </div>
              <div>
                <span className="text-lg font-bold text-neutral-100 font-cinematic block">
                  ذاكرة لا تموت | Chronicles
                </span>
                <span className="text-[11px] text-amber-500/80 font-latin-cinzel">
                  THE ARCHIVAL VAULT OF HUMAN MEMORY
                </span>
              </div>
            </div>

            <p className="text-xs text-neutral-400 leading-relaxed max-w-sm">
              الموقع الرسمي والمستودع التوثيقي لصفحة «ذاكرة لا تموت | Chronicles». نوثق التاريخ، نسبر الغموض، نحتفي بعجائب الطبيعة، ونستحضر نوستالجيا وذكريات الزمن الجميل.
            </p>

            <div className="flex items-center gap-2 text-xs text-neutral-400">
              <ShieldCheck className="w-4 h-4 text-amber-500" />
              <span>محتوى أرشيفي سينمائي موجه لعشاق المعرفة والتاريخ.</span>
            </div>
          </div>

          {/* Pillars */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-neutral-200 uppercase tracking-wider font-cinematic">
              أقسام الأرشيف
            </h4>
            <ul className="space-y-2 text-xs text-neutral-400">
              <li>
                <button onClick={() => onNavigate('archive')} className="hover:text-amber-300 transition-colors">
                  التاريخ والغموض
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('archive')} className="hover:text-amber-300 transition-colors">
                  الوثائق والقصص السرية
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('archive')} className="hover:text-amber-300 transition-colors">
                  عجائب الطبيعة والكون
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('archive')} className="hover:text-amber-300 transition-colors">
                  نوستالجيا وذكريات الزمن الجميل
                </button>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-neutral-200 uppercase tracking-wider font-cinematic">
              روابط سريعة
            </h4>
            <ul className="space-y-2 text-xs text-neutral-400">
              <li>
                <button onClick={() => onNavigate('documentaries')} className="hover:text-amber-300 transition-colors">
                  الوثائقيات والسينما
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('timeline')} className="hover:text-amber-300 transition-colors">
                  آلة الزمن الأرشيفية
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-amber-300 transition-colors">
                  عن المشروع والرؤية
                </button>
              </li>
              <li>
                <button onClick={onOpenSuggest} className="text-amber-400 hover:text-amber-300 font-semibold transition-colors">
                  اقترح قصة أو شارك وثيقة
                </button>
              </li>
            </ul>
          </div>

          {/* Platform Back to top */}
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-neutral-200 uppercase tracking-wider font-cinematic">
              العودة للأعلى
            </h4>
            <button
              onClick={scrollToTop}
              className="p-3 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-300 hover:text-amber-300 flex items-center justify-between w-full text-xs transition-colors"
            >
              <span>الصعود لأعلى الصفحة</span>
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Bottom Disclaimer & Copyright */}
        <div className="pt-8 border-t border-neutral-900/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-neutral-400">
          <p>
            © {new Date().getFullYear()} «ذاكرة لا تموت | Chronicles». جميع الحقوق الفكرية والتصميمية محفوظة.
          </p>

          <p className="text-neutral-400 text-center sm:text-left">
            المحتوى المتاح حالياً هو نموذج أرشيفي تجريبي خاضع للتدقيق والتحديث المستمر.
          </p>
        </div>

      </div>
    </footer>
  );
};
