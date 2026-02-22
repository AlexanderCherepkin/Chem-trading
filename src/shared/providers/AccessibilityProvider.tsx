import { useState, useEffect, type ReactNode } from 'react';
import { AccessibilityContext, type FontSizeLevel } from './AccessibilityContext';

const STORAGE_KEY = 'ct-font-size';
const LEVELS: FontSizeLevel[] = ['normal', 'large', 'xl'];

export default function AccessibilityProvider({ children }: { children: ReactNode }) {
    const [fontSize, setFontSizeState] = useState<FontSizeLevel>(() => {
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            if (stored && LEVELS.includes(stored as FontSizeLevel)) {
                return stored as FontSizeLevel;
            }
        } catch {
            // SSR or localStorage blocked
        }
        return 'normal';
    });

    useEffect(() => {
        document.documentElement.setAttribute('data-font-size', fontSize);
        try {
            localStorage.setItem(STORAGE_KEY, fontSize);
        } catch {
            // localStorage blocked
        }
    }, [fontSize]);

    const setFontSize = (level: FontSizeLevel) => setFontSizeState(level);

    const cycleFontSize = () => {
        setFontSizeState((prev) => {
            const idx = LEVELS.indexOf(prev);
            return LEVELS[(idx + 1) % LEVELS.length];
        });
    };

    return (
        <AccessibilityContext.Provider value={{ fontSize, setFontSize, cycleFontSize }}>
            {children}
        </AccessibilityContext.Provider>
    );
}
