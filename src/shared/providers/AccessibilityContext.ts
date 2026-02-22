import { createContext, useContext } from 'react';

export type FontSizeLevel = 'normal' | 'large' | 'xl';

interface AccessibilityContextValue {
    fontSize: FontSizeLevel;
    setFontSize: (level: FontSizeLevel) => void;
    cycleFontSize: () => void;
}

export const AccessibilityContext = createContext<AccessibilityContextValue>({
    fontSize: 'normal',
    setFontSize: () => { },
    cycleFontSize: () => { },
});

export const useAccessibility = () => useContext(AccessibilityContext);
