import React, { useState } from 'react';
import { 
  Tv, 
  Send, 
  Check, 
  Mail, 
  Share2, 
  Users, 
  Flame,
  Globe,
  Bell
} from 'lucide-react';

export const SocialCommunityHub: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 5000);
  };

  const platforms = [
    {
      name: 'قناة يوتيوب',
      handle: 'Chronicles / ذاكرة لا تموت',
      badge: 'وثائقيات كاملة',
      color: 'hover:border-red-600/50 hover:bg-red-950/20 text-red-400',
      url: 'https://youtube.com',
    },
    {
      name: 'صفحة فيسبوك',
      handle: 'ذاكرة لا تموت - Chronicles',
      badge: 'القصص والمنشورات اليومية',
      color: 'hover:border-blue-600/50 hover:bg-blue-950/20 text-blue-400',
      url: 'https://facebook.com',
    },
    {
      name: 'إنستغرام',
      handle: '@chronicles.memory',
      badge: 'صور الأرشيف النادرة',
      color: 'hover:border-pink-600/50 hover:bg-pink-950/20 text-pink-400',
      url: 'https://instagram.com',
    },
    {
      name: 'تيك توك',
      handle: '@chronicles_ar',
      badge: 'مقاطع وثائقية سريعة',
      color: 'hover:border-neutral-400/50 hover:bg-neutral-800/30 text-neutral-200',
      url: 'https://tiktok.com',
    },
    {
      name: 'قناة تيليجرام',
      handle: 't.me/Chronicles_Archive',
      badge: 'وثائق ومخطوطات PDF',
      color: 'hover:border-cyan-600/50 hover:bg-cyan-950/20 text-cyan-400',
      url: 'https://telegram.org',
    }
  ];

  return (
    <section id="community" className="py-16 sm:py-20 relative bg-[#09090c] border-t border-neutral-800 scroll-mt-20 sm:scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Social Platforms Links */}
          <div className="lg:col-span-7 space-y-6 text-right">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-500 font-latin-cinzel tracking-wider uppercase">
                <Users className="w-4 h-4 text-amber-400" />
                <span>COMMUNITY & OFFICIAL CHANNELS</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-neutral-100 font-cinematic">
                انضم إلى منصات «ذاكرة لا تموت»
              </h2>
              <p className="text-sm text-neutral-400 max-w-lg">
                تابعنا على شبكات التواصل الاجتماعي لمشاهدة المقاطع الحصرية، والمشاركة في النقاشات حول ألغاز الحلقات الجديدة.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {platforms.map((platform, idx) => (
                <a
                  key={idx}
                  href={platform.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`p-3.5 rounded-xl bg-[#121319] border border-neutral-800 transition-all flex items-center justify-between group ${platform.color}`}
                >
                  <div className="space-y-0.5">
                    <div className="text-xs font-bold text-neutral-200 group-hover:text-white">
                      {platform.name}
                    </div>
                    <div className="text-[11px] text-neutral-400">
                      {platform.handle}
                    </div>
                  </div>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-neutral-900 border border-neutral-800 text-neutral-400 group-hover:text-neutral-200">
                    {platform.badge}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Newsletter Subscription Box */}
          <div className="lg:col-span-5">
            <div className="bg-[#12131a] border border-amber-900/30 rounded-2xl p-6 sm:p-8 space-y-4 text-right relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-600/10 rounded-full blur-2xl pointer-events-none" />

              <div className="w-10 h-10 rounded-lg bg-amber-950/60 border border-amber-700/40 flex items-center justify-center text-amber-400">
                <Bell className="w-5 h-5" />
              </div>

              <h3 className="text-lg font-bold text-neutral-100 font-cinematic">
                نشرة «حفظة الذاكرة» الأسبوعية
              </h3>

              <p className="text-xs text-neutral-300 leading-relaxed font-light">
                اشترك لتصلك الوثيقة الأسبوعية، وتحليلات الأحداث الغامضة، وروابط الحلقات الجديدة مباشرة إلى بريدك الإلكتروني.
              </p>

              {subscribed ? (
                <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-800/50 text-emerald-300 text-xs flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>تم اشتراكك بنجاح في نشرة «ذاكرة لا تموت» الأرشيفية!</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="space-y-2.5">
                  <div className="relative">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="أدخل بريدك الإلكتروني..."
                      required
                      className="w-full py-2.5 px-3.5 pr-10 rounded-lg bg-neutral-900 border border-neutral-800 focus:border-amber-500 text-neutral-200 text-xs outline-none transition-all placeholder:text-neutral-400 text-right"
                    />
                    <Mail className="w-4 h-4 text-neutral-400 absolute right-3.5 top-3" />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-2.5 rounded-lg bg-gradient-to-r from-amber-600 to-amber-500 hover:from-amber-500 hover:to-amber-400 text-neutral-950 font-bold text-xs flex items-center justify-center gap-2 transition-all shadow-md active:scale-98"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>اشترك الآن مجاناً</span>
                  </button>
                </form>
              )}

              <p className="text-[10px] text-neutral-400">
                نحترم خصوصيتك بالكامل. لن نرسل أي رسائل دعائية غير مرغوب فيها.
              </p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
