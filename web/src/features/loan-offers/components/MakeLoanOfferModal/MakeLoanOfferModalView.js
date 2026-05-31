import { Loader2 } from "lucide-react";
import styles from "./MakeLoanOfferModal.module.css";
import ExitOverlayButton from "../../../../shared/components/ExitOverlayButton/ExitOverlayButton";
import { formatBalance, handleAmountOnChange, handleAmountOnBlur } from "../../../wallet/utils/WalletHelpFunctions";
import inputStyles from "../../../../shared/styles/InputStyles.module.css";

export default function MakeLoanOfferModalView({
    onSubmit,
    fieldsStates,
    fieldsValidationFunctions,
    fieldValidationTracker,
    fieldValues,
    amountField,
    balance,
    wallet,
    onExit,
    isSubmitting
}) {

    // mock wallet for testing
    // const wallet = {
    //     balance: 9000,
    //     currency: "PHP"
    // }

    return (
        <div className={styles.content}>
            <div className={styles.header}>
                <p
                    style={{
                        fontSize: "1.1rem"
                    }}
                >Make a Loan Offer</p>
            </div>

            <div className={styles.body}>

                <div className={`${styles.field} ${styles.amount}`}>
                    <p>Enter amount</p>

                    <div className={`${styles.inputWrapper} ${inputStyles.inputWrapper} ${ !balance.isSufficient ? inputStyles.error : ""}`}>
                        <p>{ wallet?.currency }</p>

                        <input 
                            type="text" 
                            inputMode="decimal" 
                            placeholder="0.00"
                            value={fieldValues.amount.amount}
                            onChange={(e) => handleAmountOnChange(e, "withdraw", wallet?.balance, fieldValues.amount.set, fieldValidationTracker.amount.setIsValid, balance.setIsSufficient)}
                            onBlur={() => handleAmountOnBlur(fieldValues.amount.amount, fieldValues.amount.set)}
                            disabled={isSubmitting}
                            ref={amountField}
                        />
                    </div>

                    { (!balance.isSufficient && wallet) && 
                    <p 
                        style={{
                            fontSize: ".7rem",
                            color: "#a51111"
                        }}
                    >Insufficient balance</p>
                    }

                    <p 
                        style={{
                            fontSize: ".7rem",
                            color: "#626262"
                        }}
                    >Wallet Balance: {`${wallet?.currency} ${formatBalance(wallet?.balance)}`}</p>
                </div>
                
                <div className={`${styles.field} ${styles.loanTerm}`}>
                    <p>Loan Term in months</p>

                    <div className={`${styles.inputWrapper} ${inputStyles.inputWrapper}`}>
                        <input  
                            type="text"
                            inputMode="numeric"
                            onChange={(e) => fieldsValidationFunctions.handleLoanTermFieldOnChange(e.target.value)}
                            value={fieldValues.loanTerm.loanTerm}
                        />

                        <p style={{color: "#6f6f6f"}}>months</p>
                    </div>
                </div>

                <div className={`${styles.interestRatesSection}`}>
                    <p style={{fontSize: "1rem"}}>Set interest rates</p>

                    <div className={styles.fields}>
                        <div className={`${styles.field} ${styles.monthlyRate}`}>

                            <p className={styles.fieldLabel}>Monthly interest rate</p>

                            <div className={`${styles.inputWrapper} ${inputStyles.inputWrapper}`}>
                                <input  
                                    type="text"
                                    placeholder="1 - 100"
                                    inputMode="decimal"
                                    onChange={(e) => fieldsValidationFunctions.handleInterestRateFieldOnChange("monthly", e.target.value)}
                                    value={fieldValues.interestRates.monthly.interestRate}
                                    disabled={!fieldsStates.monthlyFieldIsOpen}
                                />

                                <p>%</p>
                            </div>

                            <p className={`${styles.fieldHelperText} ${!fieldsStates.monthlyFieldIsOpen ? styles.hide : styles.show}`}>Loan term must be reach at least 2 months.</p>
                        </div>

                        <div className={`${styles.field} ${styles.quarterlyRate}`}>

                            <p className={styles.fieldLabel}>Quarterly interest rate</p>

                            <div className={`${styles.inputWrapper} ${inputStyles.inputWrapper}`}>
                                <input  
                                    type="text"
                                    placeholder="1 - 100"
                                    inputMode="decimal"
                                    onChange={(e) => fieldsValidationFunctions.handleInterestRateFieldOnChange("quarterly", e.target.value)}
                                    value={fieldValues.interestRates.quarterly.interestRate}
                                    disabled={!fieldsStates.quarterlyFieldIsOpen}
                                />

                                <p>%</p>
                            </div>

                            <p className={`${styles.fieldHelperText} ${!fieldsStates.quarterlyFieldIsOpen ? styles.hide : styles.show}`}>Loan term must be reach at least 8 months.</p>
                        </div>

                        
                        <div className={`${styles.field} ${styles.annualRate}`}>

                            <p className={styles.fieldLabel}>Annual interest rate</p>

                            <div className={`${styles.inputWrapper} ${inputStyles.inputWrapper}`}>
                                <input  
                                    type="text"
                                    placeholder="1 - 100"
                                    inputMode="decimal"
                                    onChange={(e) => fieldsValidationFunctions.handleInterestRateFieldOnChange("annually", e.target.value)}
                                    value={fieldValues.interestRates.annually.interestRate}
                                    disabled={!fieldsStates.annualFieldIsOpen}
                                />

                                <p>%</p>
                            </div>
                            
                            <p className={`${styles.fieldHelperText} ${!fieldsStates.annualFieldIsOpen ? styles.hide : styles.show}`}>Loan term must be reach at least 2 years (24 months).</p>
                        </div>

                        
                    </div>
                </div>

                <button 
                    className={styles.submitButton}
                    type="submit" 
                    style={{
                        fontSize: ".8rem",
                        fontFamily: "Inter"
                    }}
                    onClick={onSubmit}
                    disabled={
                        isSubmitting ||
                        !(fieldValidationTracker.amount.isValid &&
                        fieldValidationTracker.loanTerm.isValid &&
                        fieldValidationTracker.interestRates.isValid)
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
                    <>Create offer</>
                    }
                </button>
            
            </div> 

            <ExitOverlayButton 
                onClick={onExit}
                position={{
                    top: "1rem",
                    right: "1rem"
                }}
            />
        </div>
    );
}