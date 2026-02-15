export interface NewsItem {
  id: string;
  title: string;
  title_en?: string;
  content: string;
  content_en?: string;
  image_url?: string;
  published_at: string;
  created_at: string;
  ai_label?: 'Price Impact' | 'Logistics Alert' | 'Market Pulse';
  sentiment?: 'positive' | 'neutral' | 'negative';
  ai_summary?: string;
  ai_summary_en?: string;
  relevance_score?: number;
  location?: {
    name: string;
    lat: number;
    lng: number;
  };
}
