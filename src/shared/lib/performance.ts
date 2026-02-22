/**
 * Web Vitals and Performance Monitoring Utilities
 * This can be integrated with Google Analytics, Sentry, or custom backends.
 */

interface PerformanceMetric {
    name: string;
    value: number;
    rating: 'good' | 'needs-improvement' | 'poor';
    navigationType: string;
}

export const logPerformanceMetric = (metric: PerformanceMetric) => {
    // Console logging for development
    if (import.meta.env.DEV) {
        const color =
            metric.rating === 'good' ? '#39FF14' :
                metric.rating === 'needs-improvement' ? '#FFAA00' :
                    '#FF0000';

        console.log(
            `%c[Performance] %c${metric.name}: %c${Math.round(metric.value)}ms %c(${metric.rating})`,
            'color: #888;',
            'color: white; font-weight: bold;',
            `color: ${color};`,
            'color: #888;'
        );
    }

    // TODO: Send to external service in production (GA4, Sentry, Custom API)
    // if (!import.meta.env.DEV) {
    //   sendToAnalytics(metric);
    // }
};

export const initPerformanceMonitoring = () => {
    if (typeof window === 'undefined') return;

    // Basic LCP (Largest Contentful Paint) observer
    try {
        const lcpObserver = new PerformanceObserver((entryList) => {
            const entries = entryList.getEntries();
            const lastEntry = entries[entries.length - 1];

            let rating: PerformanceMetric['rating'] = 'good';
            if (lastEntry.startTime > 2500) rating = 'needs-improvement';
            if (lastEntry.startTime > 4000) rating = 'poor';

            logPerformanceMetric({
                name: 'LCP',
                value: lastEntry.startTime,
                rating,
                navigationType: performance.getEntriesByType('navigation')[0]?.entryType || 'navigate'
            });

            // Stop observing after the first LCP is reported (usually what we care about)
            lcpObserver.disconnect();
        });

        lcpObserver.observe({ type: 'largest-contentful-paint', buffered: true });
    } catch (e) {
        console.warn('PerformanceObserver for LCP not supported');
    }

    // FID (First Input Delay) / INP (Interaction to Next Paint) approximations could go here
};
