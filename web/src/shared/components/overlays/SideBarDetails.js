import { useState } from 'react';
import styles from './SideBarDetails.module.css';
import { createPortal } from "react-dom";

export default function SideBarDetails({
    clearSideBarsContext,
    isOpen,
    isActive,
    setIsOpen,
    setIsActive,
    modalLevel=1,
    children
}) {

    function handleClose() {
        setIsActive(false);
    
        setTimeout(() => {
            setIsOpen(false);

            clearSideBarsContext();
        }, 300);
    }

    if (!isOpen) return null;

    return createPortal(
        <>
            <div 
                className={`${styles.backdrop} ${isActive ? styles.active : ''}`}
                style={{
                    zIndex: (modalLevel * 2) - 1
                }}
                onMouseDown={(e) => {
                    e.stopPropagation();
                    handleClose();
                }}
            />

            <div 
                className={`${styles.sidebar} ${isActive ? styles.active : ''}`}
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