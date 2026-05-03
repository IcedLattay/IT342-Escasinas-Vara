import styles from "./LoanOfferDetails.module.css";
import ExitOverlayButton from "../../../../../shared/components/ExitOverlayButton/ExitOverlayButton";

export default function LoanOfferDetailsView({
    onClickExit 
}) {
    return (
        <div className={styles.content}>
            <p>sdddddddddsdasfaisdoansdosdnasndkajsf</p>
            
            <ExitOverlayButton 
                onClick={onClickExit}
                position={{
                    top: "2rem",
                    left: "1rem"
                }}
            />
        </div>

    );
}