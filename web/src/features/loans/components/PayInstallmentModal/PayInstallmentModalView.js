import ExitOverlayButton from "../../../../shared/components/ExitOverlayButton/ExitOverlayButton";
import styles from "./PayInstallmentModal.module.css";
import inputStyles from "../../../../shared/styles/InputStyles.module.css";
import { Loader2 } from "lucide-react";

export default function PayInstallmentModalView({
    onClickExit,
    onClickSubmit,
    detailsToDisplay,
    amountField,
    isSubmitting,
    wallet
}) {

    return (
        <div className={styles.content}>
            <div className={styles.header}>
                <p
                    style={{
                        fontSize: "1.1rem"
                    }}
                >Pay installment</p>
            </div>

            <div className={styles.body}>
                <div className={`${styles.field} ${styles.amount}`}>
                    <p>Enter amount</p>

                    <div className={`${styles.inputWrapper} ${inputStyles.inputWrapper} ${ (!amountField.isWithinRemaining || !amountField.isWithinBalance) ? inputStyles.error : ""}`}>
                        <p>{ wallet?.currency }</p>

                        <input 
                            type="text" 
                            inputMode="decimal" 
                            placeholder="0.00"
                            value={amountField.amount}
                            onChange={(e) => amountField.handleAmountFieldOnChange(e.target.value)}
                            onBlur={amountField.handleAmountFieldOnBlur}
                            disabled={isSubmitting}
                        />
                    </div>

                    { (wallet && 
                    (!amountField.isWithinRemaining || !amountField.isWithinBalance)) && 
                    <p 
                        style={{
                            fontSize: ".7rem",
                            color: "#a51111"
                        }}
                    >{ !amountField.isWithinRemaining ? "Amount exceeds the installment's remaining amount." : "Balance is insufficient." }</p>
                    }

                    <p 
                        style={{
                            fontSize: ".7rem",
                            color: "#626262"
                        }}
                    >Wallet Balance: {detailsToDisplay.availableFunds}</p>

                    <p 
                        style={{
                            fontSize: ".7rem",
                            color: "#626262",
                        }}
                    >Installment's remaining amount: {detailsToDisplay.remainingAmount}</p>
                </div>

                <button 
                    className={styles.submitButton}
                    type="submit" 
                    style={{
                        fontSize: ".8rem",
                        fontFamily: "Inter"
                    }}
                    onClick={onClickSubmit}
                    disabled={
                        isSubmitting ||
                        amountField.amount === "" ||
                        !amountField.isGreaterThanZero ||
                        !amountField.isWithinBalance ||
                        !amountField.isWithinRemaining
                    }
                >
                    { isSubmitting ? 
                    <Loader2 
                        style={{ 
                            height: "1rem",
                            margin: 0,
                            animation: "spin 1s linear infinite",
                            width: "1rem"
                        }}
                    />
                    : 
                    <>Proceed with payout</>
                    }
                </button>
            
            </div> 

            <ExitOverlayButton
                onClick={onClickExit}
                position={{
                    top: "1rem",
                    right: "1rem"
                }}
            />

        </div>
    );
}