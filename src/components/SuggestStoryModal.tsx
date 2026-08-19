import React, { useState } from 'react';
import { 
  X, 
  Send, 
  Check, 
  FilePlus, 
  Compass, 
  FileText, 
  Sparkles, 
  Clock, 
  HelpCircle,
  Paperclip
} from 'lucide-react';
import { StoryCategory } from '../types';

interface SuggestStoryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SuggestStoryModal: React.FC<SuggestStoryModalProps> = ({ isOpen, onClose }) => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<StoryCategory>('history_mystery');
  const [era, setEra] = useState('');
  const [description, setDescription] = useState('');
  const [source, setSource] = useState('');
  const [submitterName, setSubmitterName] = useState('');
  const [submitterEmail, setSubmitterEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description) return;
    
    // Save submission locally for session
    const existing = JSON.parse(localStorage.getItem('chronicles_user_submissions') || '[]');
    existing.push({
      title,
      category,
      era,
      description,
      source,
      submitterName,
      submitterEmail,
      date: new Date().toISOString()
    });
    localStorage.setItem('chronicles_user_submissions', JSON.stringify(existing));

    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      onClose();
      setTitle('');
      setDescription('');
      setEra('');
      setSource('');
      setSubmitterName('');
      setSubmitterEmail('');
    }, 2500);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
      <div className="fixed inset-0" onClick={onClose} />

      <div className="relative bg-[#0e0f14] border border-neutral-800 w-full max-w-xl rounded-2xl p-6 sm:p-7 shadow-2xl z-10 text-right space-y-5 my-8">
        
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-neutral-800 pb-3">
          <div className="flex items-center gap-2">
            <FilePlus className="w-5 h-5 text-amber-500" />
            <h3 className="text-base sm:text-lg font-bold text-neutral-100 font-cinematic">
              اقترح قصة أو شارك وثيقة أرشيفية
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {submitted ? (
          <div className="p-8 text-center space-y-3 bg-emerald-950/20 border border-emerald-800/40 rounded-xl">
            <div className="w-12 h-12 rounded-full bg-emerald-600/30 text-emerald-400 flex items-center justify-center mx-auto">
              <Check className="w-6 h-6" />
            </div>
            <h4 className="text-base font-bold text-emerald-200">
              وصلنا اقتراحك بنجاح!
            </h4>
            <p className="text-xs text-neutral-300">
              شكراً لمساهمتك في إثراء أرشيف «ذاكرة لا تموت». سيقوم فريق التوثيق والتحقيق بمراجعة التفاصيل والمصادر.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Story Title */}
            <div>
              <label className="block text-xs font-semibold text-neutral-300 mb-1">
                عنوان القصة أو اسم الحدث / الوثيقة *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="مثال: لغز اختفاء طاقم المنارة البحرية عام 1900"
                className="w-full py-2 px-3 rounded-lg bg-neutral-900 border border-neutral-800 focus:border-amber-500 text-neutral-200 text-xs outline-none"
              />
            </div>

            {/* Category selection */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { id: 'history_mystery', label: 'التاريخ والغموض' },
                { id: 'documents_cases', label: 'الوثائق والقصص' },
                { id: 'nature_wonders', label: 'عجائب الطبيعة' },
                { id: 'nostalgia_retro', label: 'النوستالجيا' },
              ].map((cat) => (
                <button
                  type="button"
                  key={cat.id}
                  onClick={() => setCategory(cat.id as StoryCategory)}
                  className={`py-1.5 px-2 rounded-lg text-xs font-medium border transition-all ${
                    category === cat.id
                      ? 'bg-amber-950/60 border-amber-500 text-amber-300 font-bold'
                      : 'bg-neutral-900 border-neutral-800 text-neutral-400 hover:text-neutral-200'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Era & Period */}
            <div>
              <label className="block text-xs font-semibold text-neutral-300 mb-1">
                الحقبة الزمنية / السنة التقريبية
              </label>
              <input
                type="text"
                value={era}
                onChange={(e) => setEra(e.target.value)}
                placeholder="مثال: أوائل القرن العشرين / الخمسينيات / العصور الوسطى"
                className="w-full py-2 px-3 rounded-lg bg-neutral-900 border border-neutral-800 focus:border-amber-500 text-neutral-200 text-xs outline-none"
              />
            </div>

            {/* Description / Summary */}
            <div>
              <label className="block text-xs font-semibold text-neutral-300 mb-1">
                ملخص القصة وما الذي يجعلها مثيرة أو غامضة؟ *
              </label>
              <textarea
                required
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="اكتب نبذة عن تفاصيل الواقعة، وما هي الأدلة أو الأسرار المتعلقة بها..."
                className="w-full py-2 px-3 rounded-lg bg-neutral-900 border border-neutral-800 focus:border-amber-500 text-neutral-200 text-xs outline-none resize-none"
              />
            </div>

            {/* Source Reference */}
            <div>
              <label className="block text-xs font-semibold text-neutral-300 mb-1">
                المصادر أو المراجع المقترحة (كتب، وثائق، روابط)
              </label>
              <input
                type="text"
                value={source}
                onChange={(e) => setSource(e.target.value)}
                placeholder="اسم كتاب، أرشيف صحفي، أو رابط وثائقي"
                className="w-full py-2 px-3 rounded-lg bg-neutral-900 border border-neutral-800 focus:border-amber-500 text-neutral-200 text-xs outline-none"
              />
            </div>

            {/* Submitter details */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div>
                <label className="block text-xs text-neutral-400 mb-1">اسمك (اختياري)</label>
                <input
                  type="text"
                  value={submitterName}
                  onChange={(e) => setSubmitterName(e.target.value)}
                  placeholder="اسم الراوي / الباحث"
                  className="w-full py-1.5 px-3 rounded-lg bg-neutral-900 border border-neutral-800 focus:border-amber-500 text-neutral-200 text-xs outline-none"
                />
              </div>
              <div>
                <label className="block text-xs text-neutral-400 mb-1">البريد الإلكتروني (اختياري)</label>
                <input
                  type="email"
                  value={submitterEmail}
                  onChange={(e) => setSubmitterEmail(e.target.value)}
                  placeholder="للتواصل معك حول الوثيقة"
                  className="w-full py-1.5 px-3 rounded-lg bg-neutral-900 border border-neutral-800 focus:border-amber-500 text-neutral-200 text-xs outline-none"
                />
              </div>
            </div>

            {/* Submit button */}
            <div className="pt-3 border-t border-neutral-800 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg bg-neutral-900 hover:bg-neutral-800 text-neutral-300 text-xs"
              >
                إلغاء
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-lg bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-neutral-950 font-bold text-xs flex items-center gap-1.5 shadow"
              >
                <Send className="w-3.5 h-3.5" />
                <span>إرسال الاقتراح للأرشيف</span>
              </button>
            </div>

          </form>
        )}

      </div>
    </div>
  );
};
