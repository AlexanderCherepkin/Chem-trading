import type { NewsItem } from '@/shared/types/news';

/**
 * Simulates AI-driven enrichment of a news item.
 * In a real production environment, this would call an LLM or a Supabase Edge Function.
 */
export function enrichNewsItem(item: Partial<NewsItem>): NewsItem {
    const title = item.title || 'Untitled Report';
    const content = item.content || '';

    // If AI result provided externally, merge it
    return {
        id: item.id || `intel-${Math.random().toString(36).substr(2, 9)}`,
        title,
        title_en: item.title_en,
        content,
        content_en: item.content_en,
        image_url: item.image_url || 'https://images.unsplash.com/photo-1518152006812-edab29b069ac?q=80&w=2070&auto=format&fit=crop',
        published_at: item.published_at || new Date().toISOString(),
        created_at: item.created_at || new Date().toISOString(),
        ai_label: item.ai_label || predictCategory(title, content),
        sentiment: item.sentiment || predictSentiment(content),
        ai_summary: item.ai_summary || (content.substring(0, 120) + '...'),
        ai_summary_en: item.ai_summary_en,
        relevance_score: item.relevance_score || Math.floor(Math.random() * 40) + 60,
        location: item.location || predictLocation(title, content)
    };
}

function predictLocation(title: string, content: string): NewsItem['location'] {
    const text = (title + ' ' + content).toLowerCase();

    const hubs = [
        { name: 'Houston, USA', keywords: ['houston', 'texas', 'usa', 'america'], lat: 29.76, lng: -95.36 },
        { name: 'Rotterdam, Netherlands', keywords: ['rotterdam', 'netherlands', 'dutch', 'europe'], lat: 51.92, lng: 4.47 },
        { name: 'Singapore', keywords: ['singapore', 'asia', 'strait'], lat: 1.35, lng: 103.81 },
        { name: 'Dhahran, Saudi Arabia', keywords: ['saudi', 'arabia', 'aramco', 'middle east', 'riyadh'], lat: 26.23, lng: 50.03 },
        { name: 'Shanghai, China', keywords: ['shanghai', 'china', 'chinese'], lat: 31.23, lng: 121.47 },
        { name: 'Aberdeen, UK', keywords: ['aberdeen', 'north sea', 'scotland', 'uk'], lat: 57.14, lng: -2.09 },
        { name: 'Basra, Iraq', keywords: ['iraq', 'basra', 'persian gulf'], lat: 30.50, lng: 47.81 },
        { name: 'Tyumen, Russia', keywords: ['russia', 'siberia', 'tyumen', 'yamal'], lat: 57.15, lng: 65.52 }
    ];

    for (const hub of hubs) {
        if (hub.keywords.some(k => text.includes(k))) {
            return { name: hub.name, lat: hub.lat, lng: hub.lng };
        }
    }

    // Default global hub if not found
    return { name: 'Global Energy Node', lat: 20 + Math.random() * 20, lng: -20 + Math.random() * 40 };
}

function predictCategory(title: string, content: string): NewsItem['ai_label'] {
    const text = (title + content).toLowerCase();
    if (text.includes('price') || text.includes('cost') || text.includes('market')) return 'Price Impact';
    if (text.includes('ship') || text.includes('logistics') || text.includes('port') || text.includes('delay')) return 'Logistics Alert';
    return 'Market Pulse';
}

function predictSentiment(content: string): NewsItem['sentiment'] {
    const text = content.toLowerCase();
    const positiveWords = ['increase', 'bullish', 'growth', 'peak', 'optimization', 'purity'];
    const negativeWords = ['disruption', 'bottleneck', 'shortage', 'delay', 'attack', 'crisis'];

    let score = 0;
    positiveWords.forEach(w => { if (text.includes(w)) score++; });
    negativeWords.forEach(w => { if (text.includes(w)) score--; });

    if (score > 0) return 'positive';
    if (score < 0) return 'negative';
    return 'neutral';
}
