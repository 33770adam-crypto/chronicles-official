import React from 'react';
import { 
  Sparkles, 
  Compass, 
  Film, 
  BookOpen, 
  Clock, 
  Play, 
  FileText, 
  ArrowLeft,
  ShieldAlert,
  Flame
} from 'lucide-react';
import { Story } from '../types';

interface HeroProps {
  featuredStory: Story;
  onSelectStory: (story: Story) => void;
  onExploreArchive: () => void;
  onExploreVideos: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  featuredStory,
  onSelectStory,
  onExploreArchive,
  onExploreVideos,
}) => {
  return (
    <section id="hero" className="relative min-h-[85vh] flex items-center pt-24 pb-16 overflow-hidden">
      {/* Cinematic Dark Background Layer with Vignette */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-25 filter grayscale contrast-125 scale-105 transition-transform duration-10000 ease-out pointer-events-none"
        style={{ 
          backgroundImage: `url('https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=2000&q=80')` 
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c] via-[#0a0a0c]/85 to-[#0a0a0c]/60 pointer-events-none" />
      <div className="absolute inset-0 film-grain opacity-40 pointer-events-none" />
      <div className="absolute inset-0 vintage-vignette pointer-events-none" />

      {/* Subtle Amber Atmospheric Glow */}
      <div className="absolute top-1/4 -right-20 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-80 h-80 bg-orange-950/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        
        {/* Experimental Content & Editorial Disclaimer Banner */}
        <div className="mb-8 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-950/40 border border-amber-800/40 text-amber-300 text-xs shadow-inner">
          <ShieldAlert className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <span className="truncate">
            الموقع الرسمي لـ «ذاكرة لا تموت» • محتوى تجريبي موثق بانتظار الاعتماد الأرشيفي النهائي
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          {/* Main Hero Typography & Call to Actions */}
          <div className="lg:col-span-7 space-y-6 text-right">
            
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <span className="w-8 h-px bg-amber-500/60 inline-block" />
                <span className="text-amber-400 text-xs sm:text-sm font-semibold tracking-wider uppercase font-latin-cinzel">
                  THE OFFICIAL CHRONICLES ARCHIVE
                </span>
              </div>
              
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-neutral-100 leading-[1.25] tracking-tight font-cinematic">
                ذاكرة لا تموت
                <span className="block text-2xl sm:text-3xl md:text-4xl font-normal text-amber-400/90 mt-2 font-latin-cinzel">
                  Chronicles
                </span>
              </h1>
            </div>

            <p className="text-neutral-300 text-base sm:text-lg leading-relaxed max-w-2xl font-light">
              نافذة وثائقية وسينمائية تسبر أغوار <strong className="text-neutral-100 font-medium">التاريخ والغموض</strong>، 
              وتنبش في أسرار <strong className="text-neutral-100 font-medium">الوثائق والقضايا المعلقة</strong>، 
              وتحتفي بـ <strong className="text-neutral-100 font-medium">عجائب الطبيعة والكون</strong>، 
              وتستحضر دفء <strong className="text-neutral-100 font-medium">النوستالجيا وذكريات الزمن الجميل</strong>.
            </p>

            {/* Core Pillars Pills */}
            <div className="flex flex-wrap gap-2 pt-2">
              <span className="px-3 py-1 rounded-md bg-[#16171e] border border-neutral-800 text-xs text-neutral-300 flex items-center gap-1.5">
                <Compass className="w-3.5 h-3.5 text-amber-500" />
                <span>التاريخ والغموض</span>
              </span>
              <span className="px-3 py-1 rounded-md bg-[#16171e] border border-neutral-800 text-xs text-neutral-300 flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-amber-500" />
                <span>الوثائق والقصص</span>
              </span>
              <span className="px-3 py-1 rounded-md bg-[#16171e] border border-neutral-800 text-xs text-neutral-300 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>عجائب الطبيعة</span>
              </span>
              <span className="px-3 py-1 rounded-md bg-[#16171e] border border-neutral-800 text-xs text-neutral-300 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-amber-500" />
                <span>نوستالجيا الزمن الجميل</span>
              </span>
            </div>

            {/* CTA Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-4">
              <button
                id="hero-explore-archive-btn"
                onClick={onExploreArchive}
                className="px-6 py-3 rounded-lg bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-neutral-950 font-bold text-sm flex items-center gap-2 shadow-lg shadow-amber-900/30 transition-all hover:scale-[1.02] active:scale-98"
              >
                <BookOpen className="w-4 h-4" />
                <span>تصفح الأرشيف والقصص</span>
                <ArrowLeft className="w-4 h-4 mr-1" />
              </button>

              <button
                id="hero-explore-videos-btn"
                onClick={onExploreVideos}
                className="px-5 py-3 rounded-lg bg-[#14151b] hover:bg-[#1a1c24] border border-neutral-700/80 hover:border-amber-600/40 text-neutral-200 hover:text-amber-200 font-medium text-sm flex items-center gap-2 transition-all"
              >
                <Film className="w-4 h-4 text-amber-500" />
                <span>الوثائقيات والسينما</span>
              </button>
            </div>

            {/* Quick Metrics Bar */}
            <div className="pt-6 border-t border-neutral-800/80 flex items-center gap-6 sm:gap-10 text-xs text-neutral-400">
              <div>
                <span className="block text-lg sm:text-xl font-bold text-neutral-100 font-latin-cinzel">100%</span>
                <span>توثيق سينمائي</span>
              </div>
              <div className="w-px h-8 bg-neutral-800" />
              <div>
                <span className="block text-lg sm:text-xl font-bold text-neutral-100 font-latin-cinzel">4</span>
                <span>ركائز أرشيفية</span>
              </div>
              <div className="w-px h-8 bg-neutral-800" />
              <div>
                <span className="block text-lg sm:text-xl font-bold text-neutral-100 font-latin-cinzel">CHRONICLES</span>
                <span>ذاكرة لا تنطفئ</span>
              </div>
            </div>

          </div>

          {/* Featured Spotlight Archival Card */}
          <div className="lg:col-span-5">
            <div className="relative group">
              
              {/* Decorative Archival Tape & Borders */}
              <div className="absolute -top-3 right-6 z-20 px-3 py-1 bg-amber-900/80 border border-amber-600/50 rounded text-[11px] font-bold text-amber-200 shadow-md font-latin-cinzel tracking-wider">
                FEATURED FILE #{featuredStory.fileNumber}
              </div>

              <div className="relative bg-[#111217] border border-neutral-800 rounded-2xl p-5 overflow-hidden shadow-2xl transition-all duration-300 group-hover:border-amber-700/50">
                
                {/* Image Frame with Aspect Ratio */}
                <div className="relative h-64 sm:h-72 rounded-xl overflow-hidden mb-4 bg-neutral-900">
                  <img
                    src={featuredStory.coverImage}
                    alt={featuredStory.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 filter brightness-90 contrast-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                  
                  {/* Category Pill Over Image */}
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded-md bg-black/70 backdrop-blur-md border border-neutral-700 text-amber-300 text-xs font-medium">
                      {featuredStory.categoryLabel}
                    </span>
                  </div>

                  {/* Read Time & Era */}
                  <div className="absolute bottom-3 right-3 left-3 flex items-center justify-between text-xs text-neutral-300">
                    <span className="flex items-center gap-1 bg-black/60 px-2 py-0.5 rounded border border-neutral-800">
                      <Clock className="w-3 h-3 text-amber-400" />
                      {featuredStory.readTime} قراءة
                    </span>
                    <span className="bg-black/60 px-2 py-0.5 rounded border border-neutral-800 text-neutral-300">
                      {featuredStory.era}
                    </span>
                  </div>
                </div>

                {/* Story Info & Snippet */}
                <div className="space-y-2.5 text-right">
                  <div className="text-xs text-amber-500 font-medium">
                    {featuredStory.location}
                  </div>
                  <h3 className="text-lg sm:text-xl font-bold text-neutral-100 group-hover:text-amber-300 transition-colors line-clamp-2">
                    {featuredStory.title}
                  </h3>
                  <p className="text-xs text-neutral-400 leading-relaxed line-clamp-3">
                    {featuredStory.synopsis}
                  </p>
                </div>

                {/* Read Full Story Button */}
                <div className="pt-4 mt-4 border-t border-neutral-800/80 flex items-center justify-between">
                  <button
                    id={`hero-open-featured-${featuredStory.id}`}
                    onClick={() => onSelectStory(featuredStory)}
                    className="w-full py-2.5 px-4 rounded-lg bg-neutral-800/90 hover:bg-amber-600 hover:text-neutral-950 text-neutral-200 text-xs font-bold transition-all flex items-center justify-center gap-2"
                  >
                    <span>افتح الملف واقرأ القصة كاملة</span>
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
