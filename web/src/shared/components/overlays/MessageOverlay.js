import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import styles from "./MessageOverlay.module.css";


export default function MessageOverlay({
    openState,
    message,
    timeVisible
}) {

    const [isActive, setIsActive] = useState(false);

    useEffect(() => {
        setIsActive(true);

        const hideTimer = setTimeout(() => {
            setIsActive(false);
        }, timeVisible);

        const closeTimer = setTimeout(() => {
            openState.setIsOpen(false);
        }, timeVisible + 300);

        return () => {
            clearTimeout(hideTimer);
            clearTimeout(closeTimer);
        };
    }, []);

    return createPortal(
        <> 
            <div
                className={`${styles.container} ${isActive ? styles.active : ""}`}
                style={{
                    position: "fixed",
                    bottom: "5rem",
                    left: "50%",
                    transform: "translateX(-50%)",
                    zIndex: "99999",
                    background: "#fff",
                    border: "1px solid #cfcfcf",
                    borderRadius: ".5rem",
                    padding: ".5rem 1rem"
                }}
            >
                {message}
            </div>
        </>,
        document.body
    );
}