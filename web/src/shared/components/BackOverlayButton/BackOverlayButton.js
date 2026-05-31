import styles from "./BackOverlayButton.module.css";

export default function BackOverlayButton({ 
    onClick,
    position
}) {
    return (
        
        <div 
            className={styles.button}
            onClick={onClick}
            style={{
                ...position
            }}
        >
            <svg width=".75rem" height=".75rem" viewBox="0 0 1455 1277" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1377 638.5L77.5 638.5M77.5 638.5L638.669 1199.5M77.5 638.5L638.669 77.4999" stroke="black" stroke-width="155" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
        </div>
    );
}