import React, { useState, useEffect } from 'react';
import { 
  Search, 
  X, 
  MapPin, 
  Calendar, 
  Clock, 
  ArrowLeft, 
  FileText,
  Sparkles
} from 'lucide-react';
import { Story } from '../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  stories: Story[];
  onSelectStory: (story: Story) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  stories,
  onSelectStory,
}) => {
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!isOpen) return null;

  const filteredStories = stories.filter((story) => {
    const term = searchTerm.toLowerCase().trim();
    if (!term) return true;
    return (
      story.title.toLowerCase().includes(term) ||
      story.subtitle.toLowerCase().includes(term) ||
      story.synopsis.toLowerCase().includes(term) ||
      story.location.toLowerCase().includes(term) ||
      story.era.toLowerCase().includes(term) ||
      story.fileNumber.toLowerCase().includes(term) ||
      story.tags.some((tag) => tag.toLowerCase().includes(term))
    );
  });

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-start justify-center p-4 pt-16 sm:pt-24 animate-fadeIn">
      <div className="fixed inset-0" onClick={onClose} />

      <div className="relative bg-[#0d0e14] border border-neutral-800 w-full max-w-2xl rounded-2xl shadow-2xl z-10 overflow-hidden text-right flex flex-col max-h-[80vh]">
        
        {/* Search Input Header */}
        <div className="p-4 border-b border-neutral-800 bg-[#12131b] flex items-center gap-3">
          <Search className="w-5 h-5 text-amber-500 shrink-0" />
          <input
            type="text"
            autoFocus
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="ابحث في عناوين القصص، الأماكن، الحقب، أو أرقام الملفات (مثال: ماري سيليست، سقطرى)..."
            className="w-full bg-transparent border-none text-neutral-100 placeholder:text-neutral-400 text-sm outline-none"
          />
          {searchTerm && (
            <button
              onClick={() => setSearchTerm('')}
              className="text-xs text-neutral-400 hover:text-white px-2 py-1 bg-neutral-800 rounded"
            >
              مسح
            </button>
          )}
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Tag Recommendations */}
        <div className="px-4 py-2.5 bg-[#101118] border-b border-neutral-800/80 flex items-center gap-2 overflow-x-auto text-[11px] text-neutral-400">
          <span className="text-amber-500 font-semibold shrink-0">مقترحات:</span>
          {['سفن الأشباح', 'مخطوطات', 'سقطرى', 'المذياع', 'الإسكندرية', 'القرن التاسع عشر'].map((quickTag) => (
            <button
              key={quickTag}
              onClick={() => setSearchTerm(quickTag)}
              className="px-2 py-0.5 rounded bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-300 shrink-0 transition-colors"
            >
              #{quickTag}
            </button>
          ))}
        </div>

        {/* Search Results List */}
        <div className="p-4 overflow-y-auto space-y-3 flex-1">
          {filteredStories.length === 0 ? (
            <div className="text-center py-12 text-neutral-400 text-xs space-y-2">
              <FileText className="w-8 h-8 text-neutral-400 mx-auto" />
              <p>لم يتم العثور على وثيقة مطابقة لبحثك «{searchTerm}»</p>
              <p className="text-[11px] text-neutral-400">جرب البحث بكلمات أخرى أو تصفح الأقسام الرئيسية.</p>
            </div>
          ) : (
            filteredStories.map((story) => (
              <div
                key={story.id}
                onClick={() => {
                  onSelectStory(story);
                  onClose();
                }}
                className="p-3.5 rounded-xl bg-[#14151e] hover:bg-[#1a1c27] border border-neutral-800 hover:border-amber-600/40 cursor-pointer transition-all flex items-center justify-between gap-4 group"
              >
                <div className="flex items-center gap-3 overflow-hidden">
                  <img
                    src={story.coverImage}
                    alt={story.title}
                    referrerPolicy="no-referrer"
                    className="w-14 h-14 rounded-lg object-cover shrink-0"
                  />
                  <div className="space-y-1 overflow-hidden">
                    <div className="flex items-center gap-2 text-[10px]">
                      <span className="text-amber-400 font-latin-cinzel font-semibold">
                        {story.fileNumber}
                      </span>
                      <span className="text-neutral-400">•</span>
                      <span className="text-neutral-400">{story.categoryLabel}</span>
                    </div>
                    <h4 className="text-xs sm:text-sm font-bold text-neutral-100 group-hover:text-amber-300 transition-colors line-clamp-1">
                      {story.title}
                    </h4>
                    <p className="text-[11px] text-neutral-400 line-clamp-1">
                      {story.synopsis}
                    </p>
                  </div>
                </div>

                <ArrowLeft className="w-4 h-4 text-neutral-400 group-hover:text-amber-400 shrink-0 group-hover:translate-x-[-2px] transition-all" />
              </div>
            ))
          )}
        </div>

        {/* Footer info */}
        <div className="px-4 py-2.5 bg-[#111218] border-t border-neutral-800 flex items-center justify-between text-[11px] text-neutral-400">
          <span>نتائج البحث: {filteredStories.length} وثيقة</span>
          <span>اضغط ESC للإغلاق</span>
        </div>

      </div>
    </div>
  );
};
