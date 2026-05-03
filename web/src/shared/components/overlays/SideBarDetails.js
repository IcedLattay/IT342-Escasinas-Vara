import { useState } from 'react';
import styles from './SideBarDetails.module.css';
import { createPortal } from "react-dom";

export default function SideBarDetails({
    isOpen,
    isClosing,
    setIsClosing,
    onClose,
    modalLevel=1,
    children
}) {
    if (!isOpen) return null;

    return createPortal(
        <>
            <div 
                className={`${styles.backdrop} ${!isClosing ? styles.active : ''}`}
                style={{
                    zIndex: (modalLevel * 2) - 1
                }}
                onMouseDown={(e) => {
                    e.stopPropagation();
                    onClose();
                }}
            />

            <div 
                className={`${styles.sidebar} ${!isClosing ? styles.active : ''}`}
                style={{
                    zIndex: modalLevel * 2
                }}
            >
                {children}
            </div>
        </>,
        document.body
    );
}