import React, { useState, useEffect } from 'react';
import { 
  X, 
  Bookmark, 
  Share2, 
  Check, 
  MapPin, 
  Clock, 
  Calendar, 
  Eye, 
  Volume2, 
  VolumeX, 
  ZoomIn, 
  FileText, 
  Quote, 
  Tag, 
  ArrowRight, 
  Sparkles,
  ShieldCheck,
  Type
} from 'lucide-react';
import { Story } from '../types';
import { ambientPlayer } from '../utils/ambientAudio';

interface StoryReaderModalProps {
  story: Story | null;
  onClose: () => void;
  isBookmarked: boolean;
  onToggleBookmark: (storyId: string) => void;
  onSelectStory: (story: Story) => void;
  allStories: Story[];
}

export const StoryReaderModal: React.FC<StoryReaderModalProps> = ({
  story,
  onClose,
  isBookmarked,
  onToggleBookmark,
  onSelectStory,
  allStories,
}) => {
  const [copied, setCopied] = useState(false);
  const [fontSize, setFontSize] = useState<'normal' | 'large' | 'xlarge'>('normal');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!story) return null;

  const handleShare = () => {
    navigator.clipboard.writeText(`${window.location.origin}#story-${story.id}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const toggleSound = () => {
    const active = ambientPlayer.toggle();
    setIsPlayingAudio(active);
  };

  const fontSizeClass = {
    normal: 'text-base sm:text-lg leading-relaxed sm:leading-loose',
    large: 'text-lg sm:text-xl leading-loose',
    xlarge: 'text-xl sm:text-2xl leading-loose',
  }[fontSize];

  const relatedStories = allStories
    .filter((s) => s.id !== story.id && (s.category === story.category || s.era === story.era))
    .slice(0, 2);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 md:p-6 animate-fadeIn">
      
      {/* Click outside backdrop */}
      <div className="fixed inset-0" onClick={onClose} />

      {/* Reader Container */}
      <div 
        id="story-reader-modal"
        className="relative bg-[#0d0e13] border border-neutral-800 w-full max-w-4xl rounded-2xl shadow-2xl overflow-hidden z-10 my-6 max-h-[92vh] flex flex-col text-right"
      >
        {/* Top Control Bar */}
        <div className="px-4 sm:px-6 py-3 bg-[#13141b] border-b border-neutral-800 flex items-center justify-between sticky top-0 z-20">
          
          <div className="flex items-center gap-2">
            <span className="font-latin-cinzel font-bold text-xs text-amber-500 bg-amber-950/40 px-2.5 py-1 rounded border border-amber-800/40">
              {story.fileNumber}
            </span>
            <span className="text-xs text-neutral-400 hidden sm:inline">
              وثيقة أرشيفية • {story.categoryLabel}
            </span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            
            {/* Font Size Adjuster */}
            <div className="flex items-center bg-neutral-900 border border-neutral-800 rounded-lg p-0.5 text-xs text-neutral-300">
              <button
                onClick={() => setFontSize('normal')}
                className={`px-2 py-1 rounded ${fontSize === 'normal' ? 'bg-amber-900/50 text-amber-300 font-bold' : 'hover:text-white'}`}
                title="حجم خط قياسي"
              >
                A
              </button>
              <button
                onClick={() => setFontSize('large')}
                className={`px-2 py-1 rounded text-sm ${fontSize === 'large' ? 'bg-amber-900/50 text-amber-300 font-bold' : 'hover:text-white'}`}
                title="حجم خط كبير"
              >
                A+
              </button>
            </div>

            {/* Ambient Sound */}
            <button
              onClick={toggleSound}
              title="أجواء صوتية للأرشيف"
              className="p-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-300 hover:text-amber-300 transition-colors"
            >
              {isPlayingAudio ? <Volume2 className="w-4 h-4 text-amber-400" /> : <VolumeX className="w-4 h-4" />}
            </button>

            {/* Bookmark */}
            <button
              onClick={() => onToggleBookmark(story.id)}
              title={isBookmarked ? "إزالة من المحفوظات" : "حفظ في الأرشيف"}
              className={`p-2 rounded-lg border transition-all ${
                isBookmarked
                  ? 'bg-amber-600 border-amber-500 text-neutral-950 font-bold'
                  : 'bg-neutral-900 border-neutral-800 text-neutral-300 hover:text-white'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
            </button>

            {/* Share */}
            <button
              onClick={handleShare}
              title="مشاركة الوثيقة"
              className="p-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-300 hover:text-white transition-colors"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4" />}
            </button>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="p-2 rounded-lg bg-neutral-900 hover:bg-red-950/60 border border-neutral-800 text-neutral-400 hover:text-red-300 transition-colors mr-1"
              aria-label="إغلاق القارئ"
            >
              <X className="w-5 h-5" />
            </button>

          </div>

        </div>

        {/* Scrollable Reader Body */}
        <div className="overflow-y-auto p-4 sm:p-8 space-y-8 flex-1">
          
          {/* Header Metadata */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3 text-xs text-amber-500/90 font-medium">
              <span className="flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" />
                {story.location}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {story.era}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {story.readTime} قراءة
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl font-black text-neutral-100 leading-tight font-cinematic">
              {story.title}
            </h1>

            <p className="text-sm sm:text-base text-neutral-300 font-light italic border-r-2 border-amber-600/60 pr-3">
              {story.subtitle}
            </p>
          </div>

          {/* Featured Cover Image */}
          <div className="relative rounded-xl overflow-hidden border border-neutral-800 max-h-96">
            <img
              src={story.coverImage}
              alt={story.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover filter brightness-90 contrast-110"
            />
            <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-3 text-xs text-neutral-400 font-light flex items-center justify-between">
              <span>أرشيف «ذاكرة لا تموت | Chronicles»</span>
              <span>تصوير وثائقي معتمد</span>
            </div>
          </div>

          {/* Key Facts Archival Box */}
          {story.keyFacts && story.keyFacts.length > 0 && (
            <div className="bg-[#12141a] border border-amber-900/30 rounded-xl p-4 sm:p-5 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-400 uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4 text-amber-500" />
                <span>حقائق موثقة من سجلات القضية</span>
              </div>
              <ul className="space-y-1.5 text-xs sm:text-sm text-neutral-300">
                {story.keyFacts.map((fact, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-amber-500 font-bold">•</span>
                    <span>{fact}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Story Paragraphs */}
          <div className={`space-y-6 text-neutral-200 font-normal ${fontSizeClass}`}>
            {story.contentParagraphs.map((paragraph, index) => (
              <p key={index} className="leading-relaxed sm:leading-loose">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Historical Quote Callout */}
          {story.historicalQuote && (
            <div className="relative my-8 p-6 rounded-xl bg-gradient-to-br from-amber-950/30 to-[#121319] border border-amber-700/30">
              <Quote className="absolute top-4 left-4 w-8 h-8 text-amber-600/30" />
              <blockquote className="text-base sm:text-lg font-amiri font-normal text-amber-100/90 leading-loose">
                «{story.historicalQuote.text}»
              </blockquote>
              <cite className="block mt-3 text-xs sm:text-sm text-amber-400/80 font-medium not-italic">
                — {story.historicalQuote.author}
              </cite>
            </div>
          )}

          {/* Gallery Thumbnails (if any) */}
          {story.galleryImages && story.galleryImages.length > 0 && (
            <div className="space-y-3 pt-4 border-t border-neutral-800">
              <h4 className="text-xs font-bold text-neutral-400 flex items-center gap-1.5">
                <ZoomIn className="w-3.5 h-3.5 text-amber-500" />
                <span>معرض الصور والوثائق الملحقة:</span>
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {story.galleryImages.map((imgUrl, i) => (
                  <div
                    key={i}
                    onClick={() => setSelectedImage(imgUrl)}
                    className="relative h-28 rounded-lg overflow-hidden border border-neutral-800 cursor-pointer group"
                  >
                    <img
                      src={imgUrl}
                      alt={`وثيقة ${i + 1}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-transparent transition-colors flex items-center justify-center">
                      <ZoomIn className="w-5 h-5 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Tags */}
          <div className="pt-4 flex flex-wrap items-center gap-2">
            <Tag className="w-3.5 h-3.5 text-neutral-400" />
            {story.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 rounded bg-[#161720] border border-neutral-800 text-xs text-neutral-400"
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* Experimental Note Disclaimer */}
          <div className="p-4 rounded-lg bg-neutral-900/60 border border-neutral-800/80 text-xs text-neutral-400 leading-relaxed text-center">
            تنويه أرشيفي: هذه الروايات والوثائق تخضع لعمليات التحقيق التاريخي والبحث المستمر بواسطة فريق «ذاكرة لا تموت | Chronicles».
          </div>

          {/* Related Stories */}
          {relatedStories.length > 0 && (
            <div className="pt-6 border-t border-neutral-800 space-y-4">
              <h4 className="text-sm font-bold text-neutral-200">
                وثائق وقصص ذات صلة قد تهمك:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {relatedStories.map((related) => (
                  <div
                    key={related.id}
                    onClick={() => onSelectStory(related)}
                    className="p-3.5 rounded-xl bg-[#14151c] hover:bg-[#1b1c26] border border-neutral-800 hover:border-amber-700/40 cursor-pointer transition-all flex items-center gap-3"
                  >
                    <img
                      src={related.coverImage}
                      alt={related.title}
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 rounded-lg object-cover shrink-0"
                    />
                    <div className="space-y-1 overflow-hidden">
                      <span className="text-[10px] text-amber-400 font-latin-cinzel">
                        {related.fileNumber}
                      </span>
                      <h5 className="text-xs font-bold text-neutral-100 line-clamp-1">
                        {related.title}
                      </h5>
                      <span className="text-[10px] text-neutral-400 block">
                        {related.readTime} قراءة
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 bg-[#111218] border-t border-neutral-800 flex items-center justify-between text-xs text-neutral-400">
          <span>«ذاكرة لا تموت | Chronicles» • جميع الحقوق محفوظة</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-200 font-medium transition-colors"
          >
            إغلاق الوثيقة
          </button>
        </div>

      </div>

      {/* Expanded Image Viewer Lightbox */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-60 bg-black/95 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button 
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 p-2 rounded-full bg-neutral-800 text-white"
          >
            <X className="w-6 h-6" />
          </button>
          <img
            src={selectedImage}
            alt="تكبير الوثيقة"
            referrerPolicy="no-referrer"
            className="max-h-[90vh] max-w-[90vw] object-contain rounded-lg border border-neutral-700"
          />
        </div>
      )}

    </div>
  );
};
