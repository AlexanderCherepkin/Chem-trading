import { useState, useEffect, useCallback } from 'react';
import { getSupabase } from '@/lib/supabase';
import { fetchExternalNews } from '@/shared/api/newsApi';
import { enrichNewsItem } from '@/shared/lib/intelligence';
import type { NewsItem } from '@/shared/types/news';

const NEWS_IMAGES = [
    '/images/news/intel-005.jpg',      // #1 Red Sea
    '/images/news/intel-lpg.png',      // #2 LPG
    '/images/news/intel-benzene.png',  // #3 Benzene
    '/images/news/intel-008.jpg',      // #4 Rotterdam
    '/images/news/intel-naphtha.png',  // #5 Naphtha
    '/images/news/intel-006.jpg',      // #6 Red Sea (Change this!)
    '/images/news/intel-2pg.png',      // #7 LPG
    '/images/news/intel-benzene.png',  // #8 Benzene
    '/images/news/intel-009.jpg',      // #9 Rotterdam
    '/images/news/intel-naphtha.png',  // #10 Naphtha
    '/images/news/intel-002.jpg',      // #11
    '/images/news/intel-003.jpg',      // #12
    '/images/news/intel-004.jpg',      // #13
    '/images/news/intel-007.jpg',      // #14
    '/images/news/intel-benzene.png',  // #15
    '/images/news/intel-lpg.png',      // #16
    '/images/news/intel-naphtha.png',  // #17
    '/images/news/intel-red-sea.png',  // #18
    '/images/news/intel-002.jpg',      // #19
    '/images/news/intel-003.jpg',      // #20
    '/images/news/intel-004.jpg',      // #21
    '/images/news/intel-005.jpg',      // #22
    '/images/news/intel-benzene.png',  // #23
    '/images/news/intel-lpg.png',      // #24
    '/images/news/intel-naphtha.png',  // #25
    '/images/news/intel-red-sea.png',  // #26
    '/images/news/intel-002.jpg',      // #27
    '/images/news/intel-003.jpg',      // #28
    '/images/news/intel-004.jpg',      // #29
    '/images/news/intel-005.jpg',      // #30
];

const GENERATED_MOCK_NEWS: NewsItem[] = Array.from({ length: 30 }, (_, i) => {
    const date = new Date(Date.now() - i * 86400000 * 0.5); // Spread over time

    // Base templates to vary content
    const templates = [
        {
            title: 'Кризис логистики в Красном море',
            title_en: 'Red Sea Logistics Crisis',
            content: 'Атаки в регионе Красного моря вынуждают танкеры менять маршруты.',
            content_en: 'Attacks in the Red Sea region are forcing tankers to reroute.',
            label: 'Logistics Alert',
            sentiment: 'negative' as const,
        },
        {
            title: 'Рост цен на СУГ в Европе',
            title_en: 'LPG Price Surge in Europe',
            content: 'Повышенный спрос со стороны промышленных секторов Германии.',
            content_en: 'Increased demand from German manufacturing sectors.',
            label: 'Price Impact',
            sentiment: 'positive' as const,
        },
        {
            title: 'Новые стандарты чистоты Бензола',
            title_en: 'New Benzene Purity Standards',
            content: 'IMO вводит новые протоколы для танкеров.',
            content_en: 'IMO introducing new purity protocols for tankers.',
            label: 'Market Pulse',
            sentiment: 'neutral' as const,
        },
        {
            title: 'Загрузка терминалов Роттердама',
            title_en: 'Rotterdam Terminal Congestion',
            content: 'Наблюдается пиковая нагрузка на основные узлы перевалки.',
            content_en: 'Peak throughput observed at major transshipment nodes.',
            label: 'Logistics Alert',
            sentiment: 'negative' as const,
        },
        {
            title: 'Азиатский спрос на нафту',
            title_en: 'Asian Naphtha Demand',
            content: 'Восстановление потребления в Китае стимулирует рынок.',
            content_en: 'Recovery in Chinese consumption stimulating the market.',
            label: 'Market Pulse',
            sentiment: 'positive' as const,
        }
    ];

    const template = templates[i % templates.length];
    const imagePath = NEWS_IMAGES[i] || NEWS_IMAGES[i % NEWS_IMAGES.length];

    return {
        id: `intel-${i + 100}`,
        title: `${template.title} #${i + 1}`,
        title_en: `${template.title_en} #${i + 1}`,
        content: `${template.content} Ожидаемое влияние на рынок оценивается аналитиками.`,
        content_en: `${template.content} Expected market impact assessed by analysts.`,
        image_url: imagePath,
        published_at: date.toISOString(),
        created_at: date.toISOString(),
        ai_label: template.label as NewsItem['ai_label'],
        sentiment: template.sentiment,
        ai_summary: `Автоматический анализ: ${template.title}`,
        ai_summary_en: `Automated analysis: ${template.title_en}`,
        relevance_score: 70 + Math.floor(Math.random() * 25),
        location: { name: 'Global Node', lat: 20 + i, lng: 30 + i }
    };
});

const MOCK_NEWS = GENERATED_MOCK_NEWS;

export function useNews() {
    const [news, setNews] = useState<NewsItem[]>(MOCK_NEWS);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchNews = useCallback(async () => {
        setIsLoading(true);
        setError(null);

        try {
            let combinedNews: NewsItem[] = [];

            // 1. Try fetching from Supabase
            const supabase = await getSupabase();
            const { data: supabaseData, error: supabaseError } = await supabase
                .from('news')
                .select('*')
                .order('published_at', { ascending: false });

            // Always start with MOCK_NEWS to ensure 30 items and localization
            combinedNews = [...GENERATED_MOCK_NEWS];

            if (!supabaseError && supabaseData) {
                const enrichedSupabase = supabaseData.map(item => enrichNewsItem(item));
                combinedNews = [...enrichedSupabase, ...combinedNews];
            }

            // 2. Fetch from External API (Optional, appended)
            try {
                const externalNews = await fetchExternalNews();
                if (externalNews && externalNews.length > 0) {
                    const enrichedExternal = externalNews.map(item => enrichNewsItem(item));
                    combinedNews = [...enrichedExternal, ...combinedNews];
                }
            } catch (e) {
                console.warn('External news fetch failed, relying on mock data');
            }

            // Sort combining all sources (Newest first)
            combinedNews.sort((a, b) =>
                new Date(b.published_at).getTime() - new Date(a.published_at).getTime()
            );

            // Deduplicate by ID
            const uniqueNews = Array.from(new Map(combinedNews.map(item => [item.id, item])).values());

            setNews(uniqueNews);
        } catch (err: any) {
            console.error('Data acquisition process failed:', err.message);
            setError(err.message);
            setNews(MOCK_NEWS);
        } finally {
            setTimeout(() => setIsLoading(false), 800);
        }
    }, []);

    useEffect(() => {
        fetchNews();

        // Auto-refresh external news every 4 hours (14400000 ms)
        // This ensures the feed doesn't "hang" for days if the tab is left open.
        const refreshInterval = setInterval(() => {
            console.log('Auto-refreshing news feed...');
            fetchNews();
        }, 4 * 60 * 60 * 1000);

        return () => clearInterval(refreshInterval);
    }, [fetchNews]);

    // Simulate live updates (every 5-10 minutes in real app, faster for demo)
    useEffect(() => {
        const interval = setInterval(() => {
            const nextIdx = Math.floor(Math.random() * 5); // 5 templates
            // Re-create the generator logic briefly
            const templates = [
                { title: 'Кризис логистики в Красном море', title_en: 'Red Sea Logistics Crisis', content: 'Атаки в регионе Красного моря вынуждают танкеры менять маршруты.', content_en: 'Attacks in the Red Sea region are forcing tankers to reroute.', label: 'Logistics Alert', sentiment: 'negative' as const, image: '/images/news/intel-005.jpg' },
                { title: 'Рост цен на СУГ в Европе', title_en: 'LPG Price Surge in Europe', content: 'Повышенный спрос со стороны промышленных секторов Германии.', content_en: 'Increased demand from German manufacturing sectors.', label: 'Price Impact', sentiment: 'positive' as const, image: '/images/news/intel-2pg.png' },
                { title: 'Новые стандарты чистоты Бензола', title_en: 'New Benzene Purity Standards', content: 'IMO вводит новые протоколы для танкеров.', content_en: 'IMO introducing new purity protocols for tankers.', label: 'Market Pulse', sentiment: 'neutral' as const, image: '/images/news/intel-benzene.png' },
                { title: 'Загрузка терминалов Роттердама', title_en: 'Rotterdam Terminal Congestion', content: 'Наблюдается пиковая нагрузка на основные узлы перевалки.', content_en: 'Peak throughput observed at major transshipment nodes.', label: 'Logistics Alert', sentiment: 'negative' as const, image: '/images/news/intel-004.jpg' },
                { title: 'Азиатский спрос на нафту', title_en: 'Asian Naphtha Demand', content: 'Восстановление потребления в Китае стимулирует рынок.', content_en: 'Recovery in Chinese consumption stimulating the market.', label: 'Market Pulse', sentiment: 'positive' as const, image: '/images/news/intel-naphtha.png' }
            ];

            const tpl = templates[nextIdx];
            const newItem: NewsItem = {
                id: `live-${Date.now()}`,
                title: `[LIVE] ${tpl.title}`,
                title_en: `[LIVE] ${tpl.title_en}`,
                content: tpl.content,
                content_en: tpl.content_en,
                image_url: tpl.image || `/images/news/intel-00${(nextIdx % 7) + 2}.jpg`,
                published_at: new Date().toISOString(),
                created_at: new Date().toISOString(),
                ai_label: tpl.label as NewsItem['ai_label'],
                sentiment: tpl.sentiment,
                ai_summary: `Live Update: ${tpl.title}`,
                ai_summary_en: `Live Update: ${tpl.title_en}`,
                relevance_score: 95 + Math.floor(Math.random() * 5),
                location: { name: 'Live Node', lat: 0, lng: 0 }
            };

            setNews(prev => [newItem, ...prev]);
        }, 60000); // 1 minute interval for demo

        return () => clearInterval(interval);
    }, []);

    return { news, isLoading, error, refresh: fetchNews };
}
