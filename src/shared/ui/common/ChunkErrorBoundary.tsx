import { Component } from 'react';
import type { ReactNode, ErrorInfo } from 'react';
import { AlertTriangle, RefreshCw } from 'lucide-react';

interface Props {
    children?: ReactNode;
    fallback?: ReactNode;
    componentName?: string;
}

interface State {
    hasError: boolean;
}

class ChunkErrorBoundary extends Component<Props, State> {
    public state: State = {
        hasError: false
    };

    public static getDerivedStateFromError(_: Error): State {
        return { hasError: true };
    }

    public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
        console.error('Uncaught error in lazy component:', error, errorInfo);
    }

    private handleRetry = () => {
        // Option 1: Just clear error boundaries and let React try again.
        // Option 2 (safer for chunk load errors): Force a window reload.
        window.location.reload();
    };

    public render() {
        if (this.state.hasError) {
            if (this.props.fallback) {
                return this.props.fallback;
            }

            return (
                <div className="flex flex-col items-center justify-center p-8 text-center bg-white/[0.02] border border-red-500/20 rounded-2xl">
                    <AlertTriangle className="w-8 h-8 text-red-500 mb-3" />
                    <h3 className="text-sm font-bold text-white mb-1">
                        Failed to load {this.props.componentName || 'component'}
                    </h3>
                    <p className="text-xs text-gray-500 mb-4">
                        A network error occurred while loading this section.
                    </p>
                    <button
                        onClick={this.handleRetry}
                        className="flex items-center gap-2 px-4 py-2 text-xs font-bold uppercase tracking-widest text-primary bg-primary/10 border border-primary/20 rounded-full hover:bg-primary/20 transition-colors"
                    >
                        <RefreshCw size={14} />
                        Retry
                    </button>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ChunkErrorBoundary;
