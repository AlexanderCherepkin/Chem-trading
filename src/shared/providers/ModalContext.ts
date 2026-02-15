import { createContext, useContext } from 'react';

interface ModalContextType {
    isModalOpen: boolean;
    setModalOpen: (open: boolean) => void;
}

export const ModalContext = createContext<ModalContextType | undefined>(undefined);

export function useModal() {
    const context = useContext(ModalContext);
    if (!context) {
        throw new Error('useModal must be used within a ModalProvider');
    }
    return context;
}
