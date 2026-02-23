import { Suspense, useRef } from 'react';
import type { ReactNode } from 'react';
import { useInView } from 'framer-motion';

interface LazyMountProps {
    children: ReactNode;
    fallback: ReactNode;
    margin?: string;
    threshold?: number;
}

/**
 * LazyMount
 * Blocks rendering of its children until the element comes into the viewport.
 * When combined with React.lazy components, this successfully defers the network request
 * for the JS chunk until the user scrolls near the component, drastically improving initial LCP.
 */
export default function LazyMount({ children, fallback, margin = "600px", threshold = 0 }: LazyMountProps) {
    const ref = useRef<HTMLDivElement>(null);
    // Trigger when the element comes within 'margin' pixels from the viewport
    const isInView = useInView(ref, { once: true, margin: margin as any, amount: threshold as any });

    return (
        <div ref={ref} className="w-full h-full">
            {isInView ? (
                <Suspense fallback={fallback}>
                    {children}
                </Suspense>
            ) : (
                fallback
            )}
        </div>
    );
}
