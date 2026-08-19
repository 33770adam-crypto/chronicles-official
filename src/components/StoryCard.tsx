import React, { useState } from 'react';
import { 
  Bookmark, 
  Clock, 
  MapPin, 
  ArrowLeft, 
  Share2, 
  Check, 
  Volume2,
  FileText
} from 'lucide-react';
import { Story } from '../types';

interface StoryCardProps {
  story: Story;
  isBookmarked: boolean;
  onToggleBookmark: (storyId: string) => void;
  onOpenStory: (story: Story) => void;
}

export const StoryCard: React.FC<StoryCardProps> = ({
  story,
  isBookmarked,
  onToggleBookmark,
  onOpenStory,
}) => {
  const [copied, setCopied] = useState(false);

  const handleShare = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(`${window.location.origin}#story-${story.id}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <article
      id={`story-card-${story.id}`}
      onClick={() => onOpenStory(story)}
      className="group relative bg-[#111217] border border-neutral-800/90 hover:border-amber-700/50 rounded-xl overflow-hidden flex flex-col transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/50 cursor-pointer"
    >
      {/* Archival File Header Stamp */}
      <div className="px-4 py-2 bg-[#16171e] border-b border-neutral-800/80 flex items-center justify-between text-[11px] text-neutral-400">
        <div className="flex items-center gap-1.5 font-latin-cinzel font-semibold text-amber-500/90 tracking-wider">
          <FileText className="w-3 h-3 text-amber-500" />
          <span>{story.fileNumber}</span>
        </div>
        <div className="flex items-center gap-2">
          {story.hasAudio && (
            <span className="flex items-center gap-1 text-[10px] text-amber-400/90 bg-amber-950/40 px-1.5 py-0.5 rounded border border-amber-800/30" title="مرفق بتسجيل صوتي">
              <Volume2 className="w-3 h-3" />
              <span>صوتي</span>
            </span>
          )}
          <span className="text-neutral-400 text-[10px]">{story.era}</span>
        </div>
      </div>

      {/* Image Container with Visual Grain */}
      <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-neutral-900">
        <img
          src={story.coverImage}
          alt={story.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter brightness-90 contrast-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111217] via-transparent to-black/30" />
        
        {/* Category Pill */}
        <div className="absolute top-2.5 right-2.5">
          <span className="px-2.5 py-0.5 rounded bg-black/75 backdrop-blur-sm border border-neutral-700 text-amber-300 text-[11px] font-medium">
            {story.categoryLabel}
          </span>
        </div>

        {/* Quick Action Overlay (Bookmark & Share) */}
        <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5 z-10">
          <button
            id={`bookmark-btn-${story.id}`}
            onClick={(e) => {
              e.stopPropagation();
              onToggleBookmark(story.id);
            }}
            title={isBookmarked ? "إزالة من المحفوظات" : "حفظ في الأرشيف الشخصي"}
            className={`p-1.5 rounded-md backdrop-blur-md border transition-all ${
              isBookmarked
                ? 'bg-amber-600 border-amber-500 text-neutral-950 font-bold'
                : 'bg-black/60 hover:bg-black/80 border-neutral-700 text-neutral-300 hover:text-white'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${isBookmarked ? 'fill-current' : ''}`} />
          </button>

          <button
            id={`share-btn-${story.id}`}
            onClick={handleShare}
            title="نسخ رابط القصة"
            className="p-1.5 rounded-md bg-black/60 hover:bg-black/80 backdrop-blur-md border border-neutral-700 text-neutral-300 hover:text-white transition-all"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Share2 className="w-3.5 h-3.5" />}
          </button>
        </div>
      </div>

      {/* Card Content & Synopsis */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-3 text-right">
        
        <div className="space-y-2">
          <div className="flex items-center gap-1.5 text-[11px] text-amber-500/80">
            <MapPin className="w-3 h-3" />
            <span className="truncate">{story.location}</span>
          </div>

          <h3 
            className="text-base sm:text-lg font-bold text-neutral-100 group-hover:text-amber-300 transition-colors line-clamp-2 leading-snug"
          >
            {story.title}
          </h3>

          <p className="text-xs text-neutral-400 line-clamp-2 leading-relaxed">
            {story.synopsis}
          </p>
        </div>

        {/* Card Footer Info & Read Trigger */}
        <div className="pt-3 border-t border-neutral-800/80 flex items-center justify-between">
          <div className="flex items-center gap-1 text-[11px] text-neutral-400">
            <Clock className="w-3 h-3 text-neutral-400" />
            <span>{story.readTime}</span>
          </div>

          <span
            className="text-xs font-semibold text-amber-400 group-hover:text-amber-300 flex items-center gap-1.5 transition-all group-hover:translate-x-[-2px]"
          >
            <span>فتح الوثيقة</span>
            <ArrowLeft className="w-3.5 h-3.5" />
          </span>
        </div>

      </div>
    </article>
  );
};
