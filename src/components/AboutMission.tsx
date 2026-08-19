import React from 'react';
import { 
  Flame, 
  Compass, 
  FileText, 
  Sparkles, 
  Clock, 
  ShieldCheck, 
  Eye, 
  CheckCircle,
  Library
} from 'lucide-react';

export const AboutMission: React.FC = () => {
  const pillars = [
    {
      icon: Compass,
      title: 'التاريخ والغموض',
      description: 'إعادة فتح الملفات التاريخية المحيرة، من الحضارات البائدة إلى ألغاز الملاحة والاختفاءات غير المفسرة، برؤية تحليلية تستند للوقائع.'
    },
    {
      icon: FileText,
      title: 'الوثائق والقصص',
      description: 'تسليط الضوء على النصوص القديمة، المراسلات الدبلوماسية السرية، الشيفرات غير المحلولة، والشهادات المحفوظة في أقبية الأرشيف العالمي.'
    },
    {
      icon: Sparkles,
      title: 'عجائب الطبيعة والظواهر',
      description: 'استكشاف أندر بقاع كوكب الأرض، والظواهر الجيولوجية والفيزيائية والبيئية الفريدة التي تبرهن على سحر وعظمة هذا الكون.'
    },
    {
      icon: Clock,
      title: 'النوستالجيا وزمن الطيبين',
      description: 'استعادة وجدانية لأصوات الماضي، ودفء العائلة حول المذياع القديم، وتفاصيل الحياة اليومية والسينمائية في منتصف القرن العشرين.'
    }
  ];

  return (
    <section id="about" className="py-16 sm:py-24 relative bg-[#0b0c10] border-t border-neutral-800 scroll-mt-20 sm:scroll-mt-24">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-950/40 border border-amber-800/40 text-amber-300 text-xs font-semibold">
            <Flame className="w-3.5 h-3.5 text-amber-500" />
            <span>رسالة المشروع ورؤيته الأرشيفية</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-black text-neutral-100 font-cinematic">
            عن «ذاكرة لا تموت | Chronicles»
          </h2>

          <p className="text-sm sm:text-base text-neutral-300 leading-relaxed font-light">
            مشروع توثيقي وثقافي مستقل وُلد من الشغف بالإبقاء على جذوة الحكايات مشتعلة. 
            نؤمن بأن الذاكرة الإنسانية هي الكنز الأثمن، وأن وراء كل حجر أو وثيقة قصة تنتظر من يرويها بحرفية وشغف.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-16">
          {pillars.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div
                key={idx}
                className="bg-[#12131a] border border-neutral-800 hover:border-amber-700/40 rounded-2xl p-6 sm:p-7 space-y-3 transition-all hover:bg-[#151620] text-right"
              >
                <div className="w-12 h-12 rounded-xl bg-amber-950/60 border border-amber-700/40 flex items-center justify-center text-amber-400 mb-2">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-neutral-100 font-cinematic">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed font-light">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Archival Code of Conduct / Standards Box */}
        <div className="bg-gradient-to-r from-[#14151e] via-[#161822] to-[#14151e] border border-neutral-800 rounded-2xl p-6 sm:p-8 text-right space-y-4">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-6 h-6 text-amber-400 shrink-0" />
            <h4 className="text-base sm:text-lg font-bold text-neutral-100">
              ميثاق التوثيق في «ذاكرة لا تموت»
            </h4>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 text-xs text-neutral-300">
            <div className="flex items-start gap-2 bg-neutral-900/50 p-3 rounded-lg border border-neutral-800">
              <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>فصل الروايات الشعبية والفرضيات عن الوقائع التاريخية والمادية المثبتة.</span>
            </div>
            <div className="flex items-start gap-2 bg-neutral-900/50 p-3 rounded-lg border border-neutral-800">
              <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>تقديم المحتوى بأسلوب سينمائي غني يحترم عقل المشاهد وشغفه بالمعرفة.</span>
            </div>
            <div className="flex items-start gap-2 bg-neutral-900/50 p-3 rounded-lg border border-neutral-800">
              <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span>إتاحة الفرصة للمتابعين والباحثين لاقتراح الوثائق والمشاركة في إثراء الأرشيف.</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
