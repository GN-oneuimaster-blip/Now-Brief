export enum TimePhase {
  MORNING = 'MORNING',
  DAY = 'DAY',
  EVENING = 'EVENING',
  LATE_NIGHT = 'LATE_NIGHT'
}

export interface WeatherData {
  current: string;
  temp: number;
  high: number;
  low: number;
  location: string;
  condition: string;
  sunset: string;
  comparison: string;
  sourceUrl?: string;
  forecast: { time: string; temp: number; icon: string }[];
}

export interface NewsArticle {
  title: string;
  source: string;
  category: string;
  imageUrl?: string;
  articleUrl?: string;
}

export interface YoutubeVideo {
  title: string;
  channel: string;
  thumbnail: string;
  views: string;
  time: string;
  url?: string;
}

export interface BriefContent {
  greeting: string;
  subtext: string;
  summaryText: string;
  weatherConditionSnippet: string; // e.g. "Heavy rainfall" or "Cloudy morning"
  weather: WeatherData;
  youtubeUploads: YoutubeVideo[];
  news: NewsArticle[];
  breakdown: string[];
}
