export type StoryCategory = 
  | 'all'
  | 'history_mystery'
  | 'documents_cases'
  | 'nature_wonders'
  | 'nostalgia_retro';

export interface Story {
  id: string;
  fileNumber: string; // e.g. "ARC-1922-B"
  title: string;
  subtitle: string;
  category: StoryCategory;
  categoryLabel: string;
  era: string; // e.g. "1912 م", "العصر القديم", "السبعينيات"
  location: string;
  readTime: string;
  coverImage: string;
  galleryImages?: string[];
  synopsis: string;
  contentParagraphs: string[];
  historicalQuote?: {
    text: string;
    author: string;
  };
  keyFacts: string[];
  tags: string[];
  viewsCount: number;
  publishedDate: string;
  videoDuration?: string;
  hasAudio?: boolean;
}

export interface DocumentaryVideo {
  id: string;
  title: string;
  duration: string;
  category: StoryCategory;
  categoryLabel: string;
  coverImage: string;
  youtubeId?: string;
  videoUrl?: string;
  views: string;
  description: string;
  date: string;
}

export interface TimelineEra {
  id: string;
  name: string;
  period: string;
  description: string;
  icon: string;
  count: number;
  featuredStoryId: string;
}

export interface UserSubmission {
  title: string;
  category: StoryCategory;
  era: string;
  description: string;
  source: string;
  submitterName: string;
  submitterEmail: string;
}
