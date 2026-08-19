import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  Bookmark, 
  Search, 
  Volume2, 
  VolumeX, 
  Film, 
  Clock, 
  Menu, 
  X, 
  Share2, 
  Compass, 
  FilePlus, 
  Flame,
  Users
} from 'lucide-react';
import { ambientPlayer } from '../utils/ambientAudio';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  bookmarksCount: number;
  onOpenBookmarks: () => void;
  onOpenSearch: () => void;
  onOpenSuggest: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  bookmarksCount,
  onOpenBookmarks,
  onOpenSearch,
  onOpenSuggest,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [audioActive, setAudioActive] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleAudio = () => {
    const active = ambientPlayer.toggle();
    setAudioActive(active);
  };

  const navItems = [
    { id: 'hero', label: 'الرئيسية', icon: Compass },
    { id: 'archive', label: 'الأرشيف والقصص', icon: BookOpen },
    { id: 'documentaries', label: 'وثائقيات وسينما', icon: Film },
    { id: 'timeline', label: 'آلة الزمن', icon: Clock },
    { id: 'about', label: 'عن المشروع', icon: Flame },
    { id: 'community', label: 'مجتمع الذاكرة', icon: Users },
  ];

  return (
    <header 
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-[#0a0a0c]/90 backdrop-blur-md border-b border-amber-950/30 shadow-2xl shadow-black/60 py-3' 
          : 'bg-gradient-to-b from-black/80 via-[#0a0a0c]/40 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Brand Logo & Title */}
        <button
          id="brand-logo-btn"
          onClick={() => onNavigate('hero')}
          className="flex items-center gap-3 text-right group transition-transform focus:outline-none"
        >
          <div className="relative w-10 h-10 rounded-lg bg-gradient-to-br from-amber-600/30 to-amber-950/60 border border-amber-500/30 flex items-center justify-center shadow-inner group-hover:border-amber-400/50 transition-all">
            <span className="text-amber-400 font-cinematic font-bold text-lg">ذ</span>
            <div className="absolute -bottom-1 -right-1 w-2.5 h-2.5 bg-amber-500 rounded-full animate-pulse"></div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-lg sm:text-xl font-bold tracking-tight text-neutral-100 group-hover:text-amber-200 transition-colors font-cinematic">
                ذاكرة لا تموت
              </span>
              <span className="text-xs text-amber-500/80 font-latin-cinzel font-semibold tracking-widest px-1.5 py-0.5 rounded bg-amber-950/40 border border-amber-800/30 hidden sm:inline-block">
                CHRONICLES
              </span>
            </div>
            <p className="text-[10px] text-neutral-400 font-light -mt-0.5 hidden md:block">
              الأرشيف الوثائقي • التاريخ • الغموض • النوستالجيا
            </p>
          </div>
        </button>

        {/* Desktop Nav Items */}
        <nav className="hidden lg:flex items-center gap-1 bg-[#121318]/70 border border-neutral-800/70 rounded-full px-4 py-1.5 backdrop-blur-sm">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                id={`nav-link-${item.id}`}
                onClick={() => onNavigate(item.id)}
                className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                  isActive 
                    ? 'bg-amber-950/60 text-amber-300 border border-amber-600/40 shadow-sm' 
                    : 'text-neutral-400 hover:text-neutral-200 hover:bg-neutral-800/40'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          
          {/* Quick Search */}
          <button
            id="navbar-search-btn"
            onClick={onOpenSearch}
            aria-label="البحث في الأرشيف"
            title="بحث في الأرشيف والوثائق"
            className="p-2 sm:px-3 sm:py-2 rounded-lg bg-neutral-900/80 hover:bg-neutral-800 border border-neutral-800 hover:border-amber-700/40 text-neutral-300 hover:text-amber-300 transition-all flex items-center gap-2 text-xs"
          >
            <Search className="w-4 h-4" />
            <span className="hidden sm:inline">ابحث في الأرشيف...</span>
          </button>

          {/* Ambient Vinyl Audio Switch */}
          <button
            id="ambient-audio-toggle"
            onClick={toggleAudio}
            title={audioActive ? "إيقاف صرير الفينيل والتوثيق" : "تشغيل أجواء التوثيق والأرشيف (فينيل هادئ)"}
            className={`p-2 rounded-lg border transition-all text-xs flex items-center gap-1.5 ${
              audioActive
                ? 'bg-amber-950/80 border-amber-600/60 text-amber-300 shadow-sm shadow-amber-900/30'
                : 'bg-neutral-900/80 border-neutral-800 text-neutral-400 hover:text-neutral-200'
            }`}
          >
            {audioActive ? <Volume2 className="w-4 h-4 animate-pulse text-amber-400" /> : <VolumeX className="w-4 h-4" />}
            <span className="hidden xl:inline text-[11px]">{audioActive ? "أجواء الأرشيف: تعمل" : "صوت الأرشيف"}</span>
          </button>

          {/* Bookmarks Vault Button */}
          <button
            id="navbar-bookmarks-btn"
            onClick={onOpenBookmarks}
            title="الملفات المحفوظة"
            className="relative p-2 rounded-lg bg-neutral-900/80 hover:bg-neutral-800 border border-neutral-800 hover:border-amber-700/40 text-neutral-300 hover:text-amber-300 transition-all"
          >
            <Bookmark className="w-4 h-4" />
            {bookmarksCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 bg-amber-600 text-amber-100 text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border border-black shadow">
                {bookmarksCount}
              </span>
            )}
          </button>

          {/* Suggest Story / Submit Document */}
          <button
            id="navbar-suggest-btn"
            onClick={onOpenSuggest}
            className="hidden md:flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-gradient-to-r from-amber-700 to-amber-600 hover:from-amber-600 hover:to-amber-500 text-neutral-950 font-semibold text-xs transition-all shadow-md shadow-amber-900/20 active:scale-95"
          >
            <FilePlus className="w-3.5 h-3.5" />
            <span>اقترح قصة / وثيقة</span>
          </button>

          {/* Mobile Menu Hamburger */}
          <button
            id="navbar-mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-white"
            aria-label="القائمة الرئيسية"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0d0e13] border-b border-neutral-800/80 px-4 pt-3 pb-6 space-y-2 mt-3 animate-fadeIn">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center justify-between px-4 py-3 rounded-lg text-sm transition-all ${
                  isActive
                    ? 'bg-amber-950/50 text-amber-300 border border-amber-700/30'
                    : 'text-neutral-300 hover:bg-neutral-800/50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-4 h-4 text-amber-500/80" />
                  <span>{item.label}</span>
                </div>
                {isActive && <div className="w-1.5 h-1.5 rounded-full bg-amber-400" />}
              </button>
            );
          })}
          
          <div className="pt-3 border-t border-neutral-800/70 flex flex-col gap-2">
            <button
              onClick={() => {
                onOpenSuggest();
                setMobileMenuOpen(false);
              }}
              className="w-full py-2.5 rounded-lg bg-amber-600 hover:bg-amber-500 text-neutral-950 font-bold text-sm flex items-center justify-center gap-2"
            >
              <FilePlus className="w-4 h-4" />
              <span>اقترح قصة أو شارك وثيقة</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
