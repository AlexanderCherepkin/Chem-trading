import { useState, useEffect, useRef, type ReactNode } from 'react';

interface LazyScrollSectionProps {
    children: ReactNode;
    /** Height to reserve while loading to prevent layout shifts */
    minHeight?: string;
    /** Margin around root. Defaults to "200px 0px" to load slightly before visible */
    rootMargin?: string;
    /** Threshold for intersection observer */
    threshold?: number;
    /** Debounce delay before triggering load (ms) to avoid loading during fast scrolling */
    delayMs?: number;
}

export default function LazyScrollSection({
    children,
    minHeight = '200px',
    rootMargin = '200px 0px',
    threshold = 0,
    delayMs = 150,
}: LazyScrollSectionProps) {
    const [shouldRender, setShouldRender] = useState(false);
    const elementRef = useRef<HTMLDivElement>(null);
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        // Fallback for browsers that don't support IntersectionObserver
        if (!('IntersectionObserver' in window)) {
            setShouldRender(true);
            return;
        }

        const element = elementRef.current;
        if (!element) return;

        const observer = new IntersectionObserver(
            (entries) => {
                const [entry] = entries;
                if (entry.isIntersecting) {
                    // Add debouncing to avoid loading if user scrolls past very quickly
                    if (!timeoutRef.current) {
                        timeoutRef.current = setTimeout(() => {
                            setShouldRender(true);
                            // Once rendered, we can stop observing
                            observer.unobserve(element);
                        }, delayMs);
                    }
                } else {
                    // If they scrolled away before the delay finished, cancel the render
                    if (timeoutRef.current) {
                        clearTimeout(timeoutRef.current);
                        timeoutRef.current = null;
                    }
                }
            },
            { rootMargin, threshold }
        );

        observer.observe(element);

        return () => {
            if (timeoutRef.current) {
                clearTimeout(timeoutRef.current);
            }
            observer.disconnect();
        };
    }, [rootMargin, threshold, delayMs]);

    // Once triggered, we just render children natively (letting Suspense handle the rest if needed)
    if (shouldRender) {
        return <>{children}</>;
    }

    // Placeholder to preserve layout structure
    return (
        <div ref={elementRef} style={{ minHeight, width: '100%' }} />
    );
}
