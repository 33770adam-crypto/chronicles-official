import React, { useState } from 'react';
import { 
  Clock, 
  Landmark, 
  Scroll, 
  Compass, 
  Radio, 
  Sparkles, 
  ArrowLeft,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { TimelineEra, Story } from '../types';

interface TimeMachineTimelineProps {
  eras: TimelineEra[];
  stories: Story[];
  onSelectStory: (story: Story) => void;
  onFilterByEra: (eraName: string) => void;
}

export const TimeMachineTimeline: React.FC<TimeMachineTimelineProps> = ({
  eras,
  stories,
  onSelectStory,
  onFilterByEra,
}) => {
  const [selectedEraId, setSelectedEraId] = useState<string>(eras[0]?.id || '');

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Landmark': return Landmark;
      case 'Scroll': return Scroll;
      case 'Compass': return Compass;
      case 'Radio': return Radio;
      default: return Sparkles;
    }
  };

  const selectedEra = eras.find((e) => e.id === selectedEraId) || eras[0];
  const featuredStory = stories.find((s) => s.id === selectedEra?.featuredStoryId) || stories[0];

  return (
    <section id="timeline" className="py-16 sm:py-20 relative bg-[#0a0a0d] scroll-mt-20 sm:scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-right mb-10 space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-amber-500 font-latin-cinzel tracking-wider uppercase">
            <Clock className="w-4 h-4 text-amber-400" />
            <span>CHRONICLES TIME MACHINE</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-neutral-100 font-cinematic">
            آلة الزمن الأرشيفية
          </h2>
          <p className="text-sm text-neutral-400 max-w-xl">
            سافر عبر الحقب الزمنية المختلفة واستكشف كيف وثّقت صفحات التاريخ وقائع الغموض وتفاصيل الحياة الماضية.
          </p>
        </div>

        {/* Horizontal Eras Selector */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mb-8">
          {eras.map((era) => {
            const Icon = getIcon(era.icon);
            const isSelected = selectedEraId === era.id;

            return (
              <button
                key={era.id}
                id={`timeline-era-${era.id}`}
                onClick={() => setSelectedEraId(era.id)}
                className={`p-4 rounded-xl text-right transition-all border flex flex-col justify-between space-y-3 ${
                  isSelected
                    ? 'bg-amber-950/40 border-amber-500/60 shadow-lg shadow-amber-950/30'
                    : 'bg-[#121319] border-neutral-800/80 hover:border-neutral-700 hover:bg-[#161720]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className={`p-2 rounded-lg ${isSelected ? 'bg-amber-600 text-neutral-950' : 'bg-neutral-800 text-amber-400'}`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-[11px] font-latin-cinzel font-bold text-neutral-400">
                    {era.count}+ وثيقة
                  </span>
                </div>

                <div>
                  <h4 className={`text-xs font-bold ${isSelected ? 'text-amber-200' : 'text-neutral-200'}`}>
                    {era.name}
                  </h4>
                  <p className="text-[11px] text-amber-500/80 font-mono mt-0.5">
                    {era.period}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Era Spotlight Presentation */}
        {selectedEra && featuredStory && (
          <div className="bg-[#12131a] border border-neutral-800 rounded-2xl p-6 sm:p-8 relative overflow-hidden">
            
            <div className="absolute top-0 left-0 w-80 h-80 bg-amber-600/5 rounded-full blur-3xl pointer-events-none" />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Text overview of the Era */}
              <div className="lg:col-span-6 space-y-4 text-right">
                <div className="inline-block px-3 py-1 rounded bg-amber-900/30 border border-amber-700/40 text-amber-300 text-xs font-medium">
                  الحقبة المحددة: {selectedEra.period}
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-neutral-100 font-cinematic">
                  {selectedEra.name}
                </h3>

                <p className="text-sm text-neutral-300 leading-relaxed font-light">
                  {selectedEra.description}
                </p>

                <div className="pt-4 flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => onSelectStory(featuredStory)}
                    className="px-5 py-2.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-neutral-950 font-bold text-xs flex items-center gap-2 transition-all shadow"
                  >
                    <span>قراءة أبرز ملف في الحقبة</span>
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </button>

                  <button
                    onClick={() => onFilterByEra(selectedEra.name)}
                    className="px-4 py-2.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-300 hover:text-white text-xs font-medium transition-colors"
                  >
                    عرض جميع ملفات هذه الحقبة
                  </button>
                </div>
              </div>

              {/* Featured Story of that Era */}
              <div className="lg:col-span-6">
                <div 
                  onClick={() => onSelectStory(featuredStory)}
                  className="group relative bg-[#181922] border border-neutral-800 hover:border-amber-600/40 rounded-xl overflow-hidden cursor-pointer transition-all p-4 flex flex-col sm:flex-row gap-4 items-center"
                >
                  <div className="relative w-full sm:w-44 h-36 rounded-lg overflow-hidden shrink-0 bg-neutral-900">
                    <img
                      src={featuredStory.coverImage}
                      alt={featuredStory.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>

                  <div className="space-y-2 text-right">
                    <span className="text-[10px] text-amber-400 font-latin-cinzel font-semibold">
                      {featuredStory.fileNumber} • {featuredStory.era}
                    </span>
                    <h4 className="text-sm font-bold text-neutral-100 group-hover:text-amber-300 transition-colors line-clamp-2">
                      {featuredStory.title}
                    </h4>
                    <p className="text-xs text-neutral-400 line-clamp-2">
                      {featuredStory.synopsis}
                    </p>
                  </div>
                </div>
              </div>

            </div>

          </div>
        )}

      </div>
    </section>
  );
};
