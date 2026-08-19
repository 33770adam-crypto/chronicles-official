import React from 'react';
import { 
  Bookmark, 
  X, 
  Trash2, 
  ArrowLeft, 
  FileText,
  Clock
} from 'lucide-react';
import { Story } from '../types';

interface BookmarksDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  bookmarkedStories: Story[];
  onRemoveBookmark: (storyId: string) => void;
  onClearAll: () => void;
  onSelectStory: (story: Story) => void;
}

export const BookmarksDrawer: React.FC<BookmarksDrawerProps> = ({
  isOpen,
  onClose,
  bookmarkedStories,
  onRemoveBookmark,
  onClearAll,
  onSelectStory,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/80 backdrop-blur-sm flex justify-start animate-fadeIn">
      <div className="fixed inset-0" onClick={onClose} />

      <div className="relative w-full max-w-md bg-[#0d0e14] border-l border-neutral-800 h-full shadow-2xl z-10 flex flex-col text-right">
        
        {/* Header */}
        <div className="p-4 sm:p-5 bg-[#12131b] border-b border-neutral-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-amber-950/60 border border-amber-700/40 text-amber-400">
              <Bookmark className="w-4 h-4 fill-current" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-neutral-100 font-cinematic">
                أرشيفك الشخصي المحفوظ
              </h3>
              <p className="text-[11px] text-neutral-400">
                {bookmarkedStories.length} وثائق محفوظة للقراءة لاحقاً
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content List */}
        <div className="p-4 overflow-y-auto flex-1 space-y-3">
          {bookmarkedStories.length === 0 ? (
            <div className="text-center py-16 space-y-3 text-neutral-400">
              <div className="w-12 h-12 rounded-full bg-neutral-900 border border-neutral-800 flex items-center justify-center mx-auto text-neutral-400">
                <Bookmark className="w-6 h-6" />
              </div>
              <p className="text-xs text-neutral-300 font-medium">لم تقم بحفظ أي وثيقة بعد</p>
              <p className="text-[11px] text-neutral-400 max-w-xs mx-auto leading-relaxed">
                اضغط على أيقونة الحفظ (🔖) في أي بطاقة قصة أو وثيقة لإضافتها إلى قائمة القراءة الخاصة بك.
              </p>
            </div>
          ) : (
            bookmarkedStories.map((story) => (
              <div
                key={story.id}
                className="p-3 bg-[#13141c] border border-neutral-800 hover:border-amber-700/40 rounded-xl space-y-2.5 transition-all group"
              >
                <div className="flex items-start gap-3">
                  <img
                    src={story.coverImage}
                    alt={story.title}
                    referrerPolicy="no-referrer"
                    className="w-16 h-16 rounded-lg object-cover shrink-0 cursor-pointer"
                    onClick={() => {
                      onSelectStory(story);
                      onClose();
                    }}
                  />
                  <div className="flex-1 space-y-1 overflow-hidden">
                    <span className="text-[10px] text-amber-500 font-latin-cinzel font-semibold">
                      {story.fileNumber}
                    </span>
                    <h4
                      onClick={() => {
                        onSelectStory(story);
                        onClose();
                      }}
                      className="text-xs font-bold text-neutral-100 hover:text-amber-300 transition-colors line-clamp-2 cursor-pointer"
                    >
                      {story.title}
                    </h4>
                  </div>
                </div>

                <div className="pt-2 border-t border-neutral-800/80 flex items-center justify-between text-xs">
                  <span className="text-[10px] text-neutral-400 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {story.readTime}
                  </span>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onRemoveBookmark(story.id)}
                      title="حذف من المحفوظات"
                      className="text-[11px] text-neutral-400 hover:text-red-400 p-1 flex items-center gap-1"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>إزالة</span>
                    </button>

                    <button
                      onClick={() => {
                        onSelectStory(story);
                        onClose();
                      }}
                      className="text-[11px] font-semibold text-amber-400 hover:text-amber-300 flex items-center gap-1"
                    >
                      <span>قراءة</span>
                      <ArrowLeft className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer with Clear All */}
        {bookmarkedStories.length > 0 && (
          <div className="p-4 bg-[#111218] border-t border-neutral-800 flex items-center justify-between">
            <button
              onClick={onClearAll}
              className="text-xs text-red-400/80 hover:text-red-400 flex items-center gap-1.5 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>إفراغ المحفوظات بالكامل</span>
            </button>
            <button
              onClick={onClose}
              className="px-3 py-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-xs font-medium"
            >
              إغلاق
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
