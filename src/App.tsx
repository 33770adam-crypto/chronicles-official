import React, { useState, useEffect, useMemo } from 'react';
import { 
  Compass, 
  FileText, 
  Sparkles, 
  Clock, 
  Layers, 
  Search, 
  Filter, 
  BookOpen, 
  Film, 
  SlidersHorizontal,
  Bookmark,
  Share2,
  Calendar,
  AlertCircle,
  ShieldCheck,
  Flame,
  Volume2
} from 'lucide-react';

import { Story, StoryCategory, DocumentaryVideo, TimelineEra } from './types';
import { INITIAL_STORIES, INITIAL_VIDEOS, TIMELINE_ERAS, CATEGORIES_CONFIG } from './data/stories';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StoryCard } from './components/StoryCard';
import { StoryReaderModal } from './components/StoryReaderModal';
import { DocumentaryCinema } from './components/DocumentaryCinema';
import { TimeMachineTimeline } from './components/TimeMachineTimeline';
import { AboutMission } from './components/AboutMission';
import { SocialCommunityHub } from './components/SocialCommunityHub';
import { SuggestStoryModal } from './components/SuggestStoryModal';
import { SearchModal } from './components/SearchModal';
import { BookmarksDrawer } from './components/BookmarksDrawer';
import { Footer } from './components/Footer';

export default function App() {
  const [stories, setStories] = useState<Story[]>(INITIAL_STORIES);
  const [videos] = useState<DocumentaryVideo[]>(INITIAL_VIDEOS);
  const [eras] = useState<TimelineEra[]>(TIMELINE_ERAS);

  const [selectedCategory, setSelectedCategory] = useState<StoryCategory>('all');
  const [selectedEraFilter, setSelectedEraFilter] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'newest' | 'views' | 'readingTime'>('newest');

  const [selectedStory, setSelectedStory] = useState<Story | null>(null);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState(false);
  const [isBookmarksDrawerOpen, setIsBookmarksDrawerOpen] = useState(false);
  const [isSuggestModalOpen, setIsSuggestModalOpen] = useState(false);

  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('chronicles_bookmarks');
      return saved ? JSON.parse(saved) : ['mary-celeste-mystery', 'voynich-manuscript'];
    } catch {
      return ['mary-celeste-mystery'];
    }
  });

  const [activeSection, setActiveSection] = useState('hero');

  // Start at top on load
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  // Sync active section on scroll (ScrollSpy)
  useEffect(() => {
    const sections = ['hero', 'archive', 'documentaries', 'timeline', 'about', 'community'];
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 180;
      for (let i = sections.length - 1; i >= 0; i--) {
        const section = document.getElementById(sections[i]);
        if (section && section.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Sync bookmarks to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('chronicles_bookmarks', JSON.stringify(bookmarkedIds));
    } catch {
      // ignore
    }
  }, [bookmarkedIds]);

  const toggleBookmark = (storyId: string) => {
    setBookmarkedIds((prev) => 
      prev.includes(storyId) ? prev.filter((id) => id !== storyId) : [...prev, storyId]
    );
  };

  const clearAllBookmarks = () => {
    setBookmarkedIds([]);
  };

  // Robust scroll to section handler
  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    if (sectionId === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const element = document.getElementById(sectionId);
    if (element) {
      const topOffset = 75;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - topOffset;
      window.scrollTo({
        top: Math.max(0, offsetPosition),
        behavior: 'smooth'
      });
    }
  };

  // Reset filters and navigate to archive
  const handleExploreAll = () => {
    setSelectedCategory('all');
    setSelectedEraFilter(null);
    setSearchQuery('');
    handleNavigate('archive');
  };

  // Filtered stories logic
  const filteredStories = useMemo(() => {
    return stories.filter((story) => {
      // Category filter
      if (selectedCategory !== 'all' && story.category !== selectedCategory) {
        return false;
      }
      // Era filter
      if (selectedEraFilter && !story.era.toLowerCase().includes(selectedEraFilter.toLowerCase()) && !story.tags.some(t => t.includes(selectedEraFilter))) {
        return false;
      }
      // Quick search bar in archive section
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const matchTitle = story.title.toLowerCase().includes(query);
        const matchSubtitle = story.subtitle.toLowerCase().includes(query);
        const matchSynopsis = story.synopsis.toLowerCase().includes(query);
        const matchFile = story.fileNumber.toLowerCase().includes(query);
        const matchLocation = story.location.toLowerCase().includes(query);
        const matchTag = story.tags.some(t => t.toLowerCase().includes(query));
        if (!matchTitle && !matchSubtitle && !matchSynopsis && !matchFile && !matchLocation && !matchTag) {
          return false;
        }
      }
      return true;
    }).sort((a, b) => {
      if (sortBy === 'views') {
        return b.viewsCount - a.viewsCount;
      }
      if (sortBy === 'readingTime') {
        return parseInt(a.readTime) - parseInt(b.readTime);
      }
      return 0; // Default order
    });
  }, [stories, selectedCategory, selectedEraFilter, searchQuery, sortBy]);

  const bookmarkedStoriesList = useMemo(() => {
    return stories.filter((s) => bookmarkedIds.includes(s.id));
  }, [stories, bookmarkedIds]);

  const featuredStory = stories[0] || INITIAL_STORIES[0];

  return (
    <div className="min-h-screen bg-[#0a0a0c] text-neutral-200 selection:bg-amber-700/30 selection:text-amber-200">
      
      {/* Top Fixed Header Navbar */}
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        bookmarksCount={bookmarkedIds.length}
        onOpenBookmarks={() => setIsBookmarksDrawerOpen(true)}
        onOpenSearch={() => setIsSearchModalOpen(true)}
        onOpenSuggest={() => setIsSuggestModalOpen(true)}
      />

      {/* Hero Cinematic Section */}
      <Hero
        featuredStory={featuredStory}
        onSelectStory={(story) => setSelectedStory(story)}
        onExploreArchive={handleExploreAll}
        onExploreVideos={() => handleNavigate('documentaries')}
      />

      {/* Main Archival Vault Explorer Section */}
      <section id="archive" className="py-16 sm:py-20 relative bg-[#0d0e13] scroll-mt-20 sm:scroll-mt-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4 text-right">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-500 font-latin-cinzel tracking-wider uppercase">
                <BookOpen className="w-4 h-4 text-amber-400" />
                <span>OFFICIAL ARCHIVE VAULT</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black text-neutral-100 font-cinematic">
                معرض الأرشيف والقصص الموثقة
              </h2>
              <p className="text-sm text-neutral-400 max-w-xl">
                تصفح الملفات والوثائق المصنفة حسب الركائز الأساسية لصفحة «ذاكرة لا تموت».
              </p>
            </div>

            {/* Quick stats indicator & Reset button */}
            <div className="flex items-center gap-2 self-start md:self-auto">
              {(selectedCategory !== 'all' || selectedEraFilter || searchQuery) && (
                <button
                  onClick={handleExploreAll}
                  className="px-3 py-1.5 rounded-lg bg-amber-950/50 hover:bg-amber-900/60 border border-amber-700/50 text-xs text-amber-300 transition-colors"
                >
                  تصفح الكل وإلغاء التصفيات
                </button>
              )}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-neutral-900 border border-neutral-800 text-xs text-neutral-300">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>متاح حالياً: {filteredStories.length} ملفات أرشيفية</span>
              </div>
            </div>
          </div>

          {/* Categories Tab Navigation */}
          <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-6 no-scrollbar">
            {CATEGORIES_CONFIG.map((cat) => {
              const isActive = selectedCategory === cat.id;
              const count = cat.id === 'all' 
                ? stories.length 
                : stories.filter((s) => s.category === cat.id).length;

              return (
                <button
                  key={cat.id}
                  id={`filter-tab-${cat.id}`}
                  onClick={() => {
                    setSelectedCategory(cat.id as StoryCategory);
                    setSelectedEraFilter(null);
                  }}
                  className={`px-4 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-2 border ${
                    isActive
                      ? 'bg-amber-950/70 border-amber-500/60 text-amber-300 shadow-md shadow-amber-950/40'
                      : 'bg-[#14151d] border-neutral-800 text-neutral-400 hover:text-neutral-200 hover:bg-[#181924]'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${isActive ? 'bg-amber-500 text-neutral-950 font-bold' : 'bg-neutral-800 text-neutral-400'}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Search & Sort Controls Bar */}
          <div className="bg-[#12131a] border border-neutral-800 rounded-xl p-3 sm:p-4 mb-8 flex flex-col sm:flex-row items-center justify-between gap-3">
            
            {/* Inline Quick Search */}
            <div className="relative w-full sm:w-80">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ابحث في هذا القسم..."
                className="w-full py-2 pr-9 pl-3 rounded-lg bg-neutral-900 border border-neutral-800 focus:border-amber-500 text-neutral-200 text-xs outline-none text-right placeholder:text-neutral-400"
              />
              <Search className="w-4 h-4 text-neutral-400 absolute right-3 top-2.5" />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute left-2.5 top-2 text-[10px] text-neutral-400 hover:text-white"
                >
                  إلغاء
                </button>
              )}
            </div>

            {/* Active Era Filter Clear Badge */}
            {selectedEraFilter && (
              <div className="flex items-center gap-2 px-3 py-1 rounded bg-amber-900/30 border border-amber-700/40 text-amber-300 text-xs">
                <span>تصفية بحقبة: {selectedEraFilter}</span>
                <button 
                  onClick={() => setSelectedEraFilter(null)}
                  className="text-amber-400 hover:text-white font-bold"
                >
                  ✕
                </button>
              </div>
            )}

            {/* Sort Dropdown */}
            <div className="flex items-center gap-2 self-end sm:self-auto text-xs text-neutral-400">
              <SlidersHorizontal className="w-3.5 h-3.5 text-amber-500" />
              <span>ترتيب حسب:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'newest' | 'views' | 'readingTime')}
                className="bg-neutral-900 border border-neutral-800 text-neutral-200 rounded-lg px-2.5 py-1.5 outline-none text-xs focus:border-amber-500"
              >
                <option value="newest">الترتيب الأرشيفي المعتمد</option>
                <option value="views">الأكثر قراءة وتوثيقاً</option>
                <option value="readingTime">مدة القراءة (الأقصر أولاً)</option>
              </select>
            </div>

          </div>

          {/* Stories Grid */}
          {filteredStories.length === 0 ? (
            <div className="bg-[#12131a] border border-neutral-800 rounded-2xl p-12 text-center space-y-3">
              <FileText className="w-10 h-10 text-neutral-400 mx-auto" />
              <h3 className="text-base font-bold text-neutral-200">
                لا توجد ملفات مطابقة في هذا التصنيف حالياً
              </h3>
              <p className="text-xs text-neutral-400 max-w-sm mx-auto">
                جرب تغيير معايير البحث أو اختيار تصنيف آخر لاستعراض وثائق الأرشيف.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('all');
                  setSelectedEraFilter(null);
                  setSearchQuery('');
                }}
                className="px-4 py-2 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-xs font-semibold"
              >
                إعادة ضبط التصفيات
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {filteredStories.map((story) => (
                <StoryCard
                  key={story.id}
                  story={story}
                  isBookmarked={bookmarkedIds.includes(story.id)}
                  onToggleBookmark={toggleBookmark}
                  onOpenStory={(selected) => setSelectedStory(selected)}
                />
              ))}
            </div>
          )}

        </div>
      </section>

      {/* Cinema & Documentaries Vault Section */}
      <DocumentaryCinema videos={videos} />

      {/* Time Machine Interactive Timeline Section */}
      <TimeMachineTimeline
        eras={eras}
        stories={stories}
        onSelectStory={(story) => setSelectedStory(story)}
        onFilterByEra={(eraName) => {
          setSelectedEraFilter(eraName);
          handleNavigate('archive');
        }}
      />

      {/* About & Mission Section */}
      <AboutMission />

      {/* Community & Social Channels Hub */}
      <SocialCommunityHub />

      {/* Footer */}
      <Footer
        onNavigate={handleNavigate}
        onOpenSuggest={() => setIsSuggestModalOpen(true)}
      />

      {/* Full Story Deep Reading Modal */}
      <StoryReaderModal
        story={selectedStory}
        onClose={() => setSelectedStory(null)}
        isBookmarked={selectedStory ? bookmarkedIds.includes(selectedStory.id) : false}
        onToggleBookmark={toggleBookmark}
        onSelectStory={(newStory) => setSelectedStory(newStory)}
        allStories={stories}
      />

      {/* Search Modal */}
      <SearchModal
        isOpen={isSearchModalOpen}
        onClose={() => setIsSearchModalOpen(false)}
        stories={stories}
        onSelectStory={(story) => setSelectedStory(story)}
      />

      {/* Bookmarks Saved Drawer */}
      <BookmarksDrawer
        isOpen={isBookmarksDrawerOpen}
        onClose={() => setIsBookmarksDrawerOpen(false)}
        bookmarkedStories={bookmarkedStoriesList}
        onRemoveBookmark={toggleBookmark}
        onClearAll={clearAllBookmarks}
        onSelectStory={(story) => setSelectedStory(story)}
      />

      {/* Suggest Story / Submit Document Modal */}
      <SuggestStoryModal
        isOpen={isSuggestModalOpen}
        onClose={() => setIsSuggestModalOpen(false)}
      />

    </div>
  );
}
