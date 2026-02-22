import { useState } from 'react';
import { Link } from 'react-router-dom';
import type { LinkProps } from 'react-router-dom';

interface PrefetchLinkProps extends LinkProps {
    /** The dynamic import() function for the component this link points to */
    onPrefetch?: () => Promise<any>;
}

/**
 * A drop-in replacement for React Router's Link that automatically
 * preloads the target component's JavaScript chunk on hover/focus.
 */
export default function PrefetchLink({ onPrefetch, onMouseEnter, onFocus, ...props }: PrefetchLinkProps) {
    const [prefetched, setPrefetched] = useState(false);

    const handlePrefetch = () => {
        if (!prefetched && onPrefetch) {
            onPrefetch().catch(() => {
                // Ignore prefetch failures, the router will handle the real fallback or error boundary
            });
            setPrefetched(true);
        }
    };

    return (
        <Link
            {...props}
            onMouseEnter={(e) => {
                handlePrefetch();
                onMouseEnter?.(e);
            }}
            onFocus={(e) => {
                handlePrefetch();
                onFocus?.(e);
            }}
        />
    );
}
