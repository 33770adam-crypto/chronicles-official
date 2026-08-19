import React, { useState } from 'react';
import { 
  Film, 
  Play, 
  Clock, 
  Eye, 
  ExternalLink, 
  X, 
  Sparkles, 
  Tv,
  CheckCircle2
} from 'lucide-react';
import { DocumentaryVideo } from '../types';

interface DocumentaryCinemaProps {
  videos: DocumentaryVideo[];
}

export const DocumentaryCinema: React.FC<DocumentaryCinemaProps> = ({ videos }) => {
  const [activeVideo, setActiveVideo] = useState<DocumentaryVideo | null>(null);

  return (
    <section id="documentaries" className="py-16 sm:py-20 relative bg-[#0c0d11] border-t border-b border-neutral-800/80 scroll-mt-20 sm:scroll-mt-24">
      
      {/* Background Ambience */}
      <div className="absolute top-0 right-1/4 w-72 h-72 bg-amber-900/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4 text-right">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-500 font-latin-cinzel tracking-wider uppercase">
              <Film className="w-4 h-4 text-amber-400" />
              <span>CHRONICLES CINEMA & DOCUMENTARIES</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-black text-neutral-100 font-cinematic">
              وثائقيات وسينما «ذاكرة لا تموت»
            </h2>
            <p className="text-sm text-neutral-400 max-w-xl">
              إنتاج مرئي سينمائي يعيد تمثيل الأحداث التاريخية والظواهر المعقدة بأسلوب بصري ساحر ومؤثرات صوتية تأخذك إلى قلب الحدث.
            </p>
          </div>

          <a
            href="https://youtube.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-red-950/40 hover:bg-red-900/60 border border-red-800/40 text-red-300 text-xs font-semibold transition-all self-start md:self-auto"
          >
            <Tv className="w-3.5 h-3.5" />
            <span>قناتنا على يوتيوب</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        {/* Video Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {videos.map((video) => (
            <div
              key={video.id}
              id={`video-card-${video.id}`}
              onClick={() => setActiveVideo(video)}
              className="group bg-[#13141a] border border-neutral-800 hover:border-amber-600/50 rounded-xl overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/70 flex flex-col"
            >
              {/* Thumbnail Frame */}
              <div className="relative h-44 sm:h-48 overflow-hidden bg-neutral-900">
                <img
                  src={video.coverImage}
                  alt={video.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 filter brightness-85 contrast-110"
                />
                
                {/* Play Button Overlay */}
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors flex items-center justify-center">
                  <div className="w-12 h-12 rounded-full bg-amber-600/90 text-neutral-950 flex items-center justify-center shadow-lg group-hover:scale-110 group-hover:bg-amber-500 transition-all">
                    <Play className="w-5 h-5 fill-current translate-x-[-1px]" />
                  </div>
                </div>

                {/* Duration Badge */}
                <div className="absolute bottom-2 left-2 bg-black/80 backdrop-blur-sm px-2 py-0.5 rounded text-[11px] font-medium text-neutral-200 border border-neutral-700 flex items-center gap-1 font-latin-cinzel">
                  <Clock className="w-3 h-3 text-amber-400" />
                  <span>{video.duration}</span>
                </div>

                {/* Category Badge */}
                <div className="absolute top-2 right-2 bg-black/80 backdrop-blur-sm px-2 py-0.5 rounded text-[10px] text-amber-300 border border-neutral-700">
                  {video.categoryLabel}
                </div>
              </div>

              {/* Text Info */}
              <div className="p-4 flex-1 flex flex-col justify-between space-y-2 text-right">
                <h3 className="text-sm font-bold text-neutral-100 group-hover:text-amber-300 transition-colors line-clamp-2 leading-snug">
                  {video.title}
                </h3>
                
                <p className="text-xs text-neutral-400 line-clamp-2 leading-relaxed">
                  {video.description}
                </p>

                <div className="pt-2 border-t border-neutral-800/80 flex items-center justify-between text-[11px] text-neutral-400">
                  <span className="flex items-center gap-1">
                    <Eye className="w-3 h-3 text-amber-500" />
                    {video.views}
                  </span>
                  <span>{video.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Video Cinema Preview Modal */}
      {activeVideo && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="fixed inset-0" onClick={() => setActiveVideo(null)} />
          
          <div className="relative bg-[#101117] border border-neutral-800 w-full max-w-3xl rounded-2xl overflow-hidden shadow-2xl z-10 text-right space-y-4 p-5 sm:p-6">
            
            {/* Header */}
            <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
              <span className="text-xs text-amber-400 font-latin-cinzel font-bold">
                CHRONICLES CINEMA PLAYER
              </span>
              <button
                onClick={() => setActiveVideo(null)}
                className="p-1.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Simulated Cinema Screen / Video Preview */}
            <div className="relative aspect-video rounded-xl overflow-hidden bg-black border border-neutral-800 flex items-center justify-center group">
              <img
                src={activeVideo.coverImage}
                alt={activeVideo.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover opacity-60"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
              
              <div className="absolute text-center space-y-3 p-4">
                <div className="w-16 h-16 rounded-full bg-amber-500 text-neutral-950 flex items-center justify-center mx-auto shadow-2xl animate-pulse">
                  <Play className="w-7 h-7 fill-current translate-x-[-1px]" />
                </div>
                <div className="text-xs text-neutral-300 font-medium">
                  عرض المعاينة الوثائقية • المدة: {activeVideo.duration}
                </div>
              </div>
            </div>

            {/* Video Details */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs text-amber-500">
                <span>{activeVideo.categoryLabel}</span>
                <span>•</span>
                <span>{activeVideo.views}</span>
              </div>
              <h3 className="text-lg font-bold text-neutral-100">
                {activeVideo.title}
              </h3>
              <p className="text-xs text-neutral-300 leading-relaxed">
                {activeVideo.description}
              </p>
            </div>

            {/* Action Bar */}
            <div className="pt-3 border-t border-neutral-800 flex flex-wrap items-center justify-between gap-3 text-xs">
              <span className="text-neutral-400">
                جميع الحلقات تُنشر كاملة عبر منصات «ذاكرة لا تموت | Chronicles».
              </span>
              <button
                onClick={() => setActiveVideo(null)}
                className="px-4 py-2 rounded-lg bg-amber-600 hover:bg-amber-500 text-neutral-950 font-bold transition-colors"
              >
                إغلاق المشاهدة
              </button>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
