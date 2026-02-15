import type { NewsItem } from '@/shared/types/news';

const API_KEY = import.meta.env.VITE_NEWS_API_KEY;
const BASE_URL = 'https://newsapi.org/v2';

export async function fetchExternalNews(query: string = 'oil industry OR "crude oil" OR "oil market" OR "petroleum industry"'): Promise<NewsItem[]> {
    if (!API_KEY) {
        console.warn('News API Key is missing. Returning empty feed.');
        return [];
    }

    try {
        const response = await fetch(
            `${BASE_URL}/everything?q=${encodeURIComponent(query)}&apiKey=${API_KEY}&pageSize=10&language=en&sortBy=publishedAt&_t=${Date.now()}`
        );

        if (!response.ok) {
            throw new Error(`News API error: ${response.statusText}`);
        }

        const data = await response.json();

        return data.articles.map((article: any, index: number) => ({
            id: `ext-${index}-${Date.now()}`,
            title: article.title,
            title_en: article.title,
            content: article.description || article.content || '',
            content_en: article.description || article.content || '',
            image_url: article.urlToImage || 'https://images.unsplash.com/photo-1518152006812-edab29b069ac?q=80&w=2070&auto=format&fit=crop',
            published_at: article.publishedAt,
            created_at: new Date().toISOString(),
            // These will be filled by AI Enrichment later
            ai_label: 'Market Pulse',
            sentiment: 'neutral',
            ai_summary: '',
            relevance_score: 70,
            location: undefined // To be resolved by AI if possible
        }));
    } catch (error) {
        console.error('Failed to fetch external news:', error);
        return [];
    }
}
