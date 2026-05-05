import { Loader2 } from "lucide-react";
import BackOverlayButton from "../../../../shared/components/BackOverlayButton/BackOverlayButton";
import ProfilePicture from "../../../../shared/components/ProfilePicture/ProfilePicture";
import styles from "./LoanRequestEditForm.module.css";

export default function LoanRequestEditFormView({
    isActive,
    detailsToDisplay,
    installmentPlan,
    reason,
    onClickBack,
    isSubmitting,
    onClickSubmit,
    submitButtonEnabled
}) {


    if (!detailsToDisplay) return null;

    return (
        <div className={`${styles.content} ${isActive ? styles.active : ""}`}>

            <div className={styles.loanRequestDetails}>
                <div className={styles.loanOfferOwnerProfileContainer}>
                    <p>Request to</p>

                    <div className={styles.loanOfferOwnerProfile}>
                        <ProfilePicture 
                            sizeInRem={1.2}
                            photoURL={detailsToDisplay.owner.photoURL}
                        />

                        <p>{detailsToDisplay.owner.name}</p>
                    </div>
                </div>

                <div 
                    className={styles.detail}
                    style={{
                        marginTop: "1.5rem"
                    }}    
                >
                    <p style={{color: "#898989"}}>Amount</p>
                    <p 
                        style={{
                            marginLeft: "auto"
                        }}
                    >
                        {detailsToDisplay.loanAmount}
                    </p>
                </div>
                
                <div 
                    className={styles.detail}
                    style={{
                        marginTop: ".5rem"
                    }}    
                >
                    <p style={{color: "#898989"}}>Term</p>
                    <p 
                        style={{
                            marginLeft: "auto"
                        }}
                    >
                        {detailsToDisplay.loanTerm}
                    </p>
                </div>
            </div>

            
            <div className={styles.installmentPlanField}>
                <p>Select a new Installment Plan</p>

                <div className={styles.installmentPlans}>
                    {detailsToDisplay?.installmentPlans.map((plan, index) => (
                        <div
                            key={index} 
                            className={styles.installmentPlan}
                            onClick={() => installmentPlan.setData(plan)}
                        >
                            <div className={`${styles.installmentPlanInnerWrapper} ${index !== 0 ? styles.next : ""}`}>
                                <p style={{color: "#898989"}}>{plan.installmentRateAndInterval}</p>

                                <div 
                                    style={{
                                        marginLeft: "auto",
                                        display: "flex",
                                        // border: "1px solid red"
                                    }}
                                > 
                                    <p>{plan.paymentDetails}</p>

                                    <div className={styles.outerCircle}>
                                        { plan.id === installmentPlan.data.id &&
                                            <div className={styles.innerCircle}/>
                                        }
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                <p 
                    style={{
                        background: "#eff1e7",
                        width: "100%",
                        padding: ".5rem .6rem",
                        boxSizing: "border-box",
                        borderRadius: ".5rem",
                        border: "1px solid #e1e3d3",
                        marginTop: "1.5rem"
                    }}
                >Maturity Value: {installmentPlan.data.maturityValue}</p>
            </div>

            <div className={styles.reasonField}>
                <p>Enter your new reason for loan</p>

                <div className={styles.textInputWrapper}>
                    <textarea
                        className={styles.textField}
                        maxLength={500}
                        placeholder="Type here..."
                        value={reason.data}
                        onChange={(e) => reason.setData(e.target.value)}
                    />
                </div>
                
            </div>

            <div className={styles.majorActionButtons}>
                <button 
                    className={`${styles.majorActionButton} ${styles.grey}`}
                    type="button" 
                    style={{
                        fontSize: ".8rem",
                        fontFamily: "Inter"
                    }}
                    onClick={onClickBack}
                >
                    <>Cancel</>   
                </button>

                <button 
                    className={`${styles.majorActionButton} ${styles.green}`}
                    type="button" 
                    style={{
                        fontSize: ".8rem",
                        fontFamily: "Inter"
                    }}
                    onClick={onClickSubmit}
                    disabled={isSubmitting || !submitButtonEnabled}
                >
                    { isSubmitting ? 
                    <Loader2 
                        style={{ 
                            height: "1rem",
                            margin: 0,
                            animation: "spin 1s linear infinite",
                            width: "1rem"
                        }}/>
                    : 
                    <>Submit</>   
                    }  
                </button>
            </div>

            <BackOverlayButton
                onClick={onClickBack}
                position={{
                    top: "2rem",
                    left: "1rem"
                }}
            />
        </div>

    ); 
}