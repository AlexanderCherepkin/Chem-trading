import React, { useState, useCallback } from 'react';
import { ModalContext } from './ModalContext';

export function ModalProvider({ children }: { children: React.ReactNode }) {
    const [openModalsCount, setOpenModalsCount] = useState(0);

    const setModalOpen = useCallback((open: boolean) => {
        setOpenModalsCount(prev => Math.max(0, open ? prev + 1 : prev - 1));
    }, []);

    const isModalOpen = openModalsCount > 0;

    return (
        <ModalContext.Provider value={{ isModalOpen, setModalOpen }}>
            {children}
        </ModalContext.Provider>
    );
}
