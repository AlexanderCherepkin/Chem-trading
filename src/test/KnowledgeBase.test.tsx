import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { BrowserRouter } from 'react-router-dom';
import { vi, describe, it, expect, beforeEach, afterEach } from 'vitest';
import KnowledgeBase from '../pages/KnowledgeBase';
import { ModalProvider } from '@/shared/providers/ModalProvider';

// Mock matchMedia for window if needed
Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: vi.fn().mockImplementation(query => ({
        matches: false,
        media: query,
        onchange: null,
        addListener: vi.fn(), // Deprecated
        removeListener: vi.fn(), // Deprecated
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
    })),
});

// Mock IntersectionObserver for Framer Motion
export class IntersectionObserver {
    root = null;
    rootMargin = '';
    thresholds = [];
    observe() { }
    unobserve() { }
    disconnect() { }
}

Object.defineProperty(window, 'IntersectionObserver', {
    writable: true,
    configurable: true,
    value: IntersectionObserver,
});
// Mock i18next
vi.mock('react-i18next', () => ({
    useTranslation: () => ({
        t: (key: string) => {
            const dictionary: Record<string, string> = {
                'common.knowledgeBase.title': 'Intelligence',
                'common.knowledgeBase.subtitle': 'Hub',
                'common.knowledgeBase.searchPlaceholder': 'Search data...',
                'common.knowledgeBase.categories.trading.title': 'Trading Category',
                'common.knowledgeBase.faqs.price.q': 'What is the price?',
                'common.knowledgeBase.faqs.price.a': 'It varies.',
            };

            if (key === 'common.knowledgeBase.categories.trading.items') {
                return {
                    'item1': 'Trading Item 1',
                    'item2': 'Trading Item 2'
                };
            }

            return dictionary[key] || key;
        },
    }),
}));

describe('KnowledgeBase Navigation', () => {
    let scrollToMock: any;
    let historyPushMock: any;

    beforeEach(() => {
        scrollToMock = vi.fn();
        historyPushMock = vi.fn();

        Object.defineProperty(window, 'scrollTo', { value: scrollToMock, writable: true });
        Object.defineProperty(window.history, 'pushState', { value: historyPushMock, writable: true });

        // Mock getBoundingClientRect
        Element.prototype.getBoundingClientRect = vi.fn(() => ({
            width: 100,
            height: 100,
            top: 200,
            left: 0,
            bottom: 0,
            right: 0,
            x: 0,
            y: 200,
            toJSON: () => { }
        }));
    });

    afterEach(() => {
        vi.restoreAllMocks();
    });

    const renderWithProviders = (component: React.ReactNode) => {
        return render(
            <BrowserRouter>
                <ModalProvider>
                    {component}
                </ModalProvider>
            </BrowserRouter>
        );
    };

    it('navigates to a category using keyboard search and sets focus/tabIndex', async () => {
        renderWithProviders(<KnowledgeBase />);

        const searchInput = screen.getByRole('combobox');

        // Type search query
        fireEvent.change(searchInput, { target: { value: 'Trading Category' } });

        await waitFor(() => {
            expect(screen.getByRole('listbox')).toBeInTheDocument();
        });

        // Find result and click it
        const resultButton = screen.getByText('Trading Category');
        fireEvent.click(resultButton);

        // Verify scrollTo was called
        expect(scrollToMock).toHaveBeenCalled();
        expect(scrollToMock).toHaveBeenCalledWith(expect.objectContaining({ behavior: 'smooth' }));

        // Verify history pushState
        expect(historyPushMock).toHaveBeenCalledWith(null, '', '#cat-trading');

        // Verify focus management
        await waitFor(() => {
            const categoryElement = document.getElementById('cat-trading');
            expect(categoryElement).not.toBeNull();
            expect(categoryElement?.getAttribute('tabindex')).toBe('-1');
            expect(document.activeElement).toBe(categoryElement);
        });
    });

    it('opens Coming Soon modal and restores focus on close', async () => {
        renderWithProviders(<KnowledgeBase />);

        // Find an article button (e.g., Trading Item 1)
        const articleButton = screen.getByText('Trading Item 1');
        articleButton.focus();

        // Ensure it received focus before we click
        expect(document.activeElement).toBe(articleButton);

        // Click to open modal
        fireEvent.click(articleButton);

        // Verify modal opened
        expect(screen.getByText('Upcoming Intelligence')).toBeInTheDocument();

        // Close modal
        const closeBtn = screen.getByText('Close Intelligence Node');
        fireEvent.click(closeBtn);

        // Verify modal closed
        await waitFor(() => {
            expect(screen.queryByText('Upcoming Intelligence')).not.toBeInTheDocument();
        });

        // Verify focus returned to trigger
        await waitFor(() => {
            expect(document.activeElement).toBe(articleButton);
        }, { timeout: 1000 });
    });
});
