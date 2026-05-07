import styles from "./OfferRequestDetails.module.css";
import { Loader2 } from "lucide-react";
import ProfilePicture from "../../../../shared/components/ProfilePicture/ProfilePicture";
import BackOverlayButton from "../../../../shared/components/BackOverlayButton/BackOverlayButton";

export default function OfferRequestDetailsView({
    isActive,
    detailsToDisplay,
    onClickBack,
    onClickAccept,
    onClickDeny,
    isSubmittingDeny,
    isSubmittingAccept
}) {

    if (!detailsToDisplay) return null;

    return (
        <div className={`${styles.content} ${isActive ? styles.active : ""}`}>      
            <div className={styles.header}>
                <p style={{fontSize: "1.1rem"}}>Request Details</p>
            </div>

            <div className={styles.loanDetails}>
                <div className={styles.userProfileContainer}>
                    <p>Request from</p>

                    <div className={styles.userProfile}>
                        <ProfilePicture 
                            sizeInRem={1.2}
                            photoURL={detailsToDisplay.owner.photoURL}
                        />

                        <p>{detailsToDisplay.owner.name}</p>
                    </div>
                </div>

                <p
                    style={{
                        marginTop: "1.75rem"
                    }}
                >Request Details</p>

                <div 
                    className={styles.detail}
                    style={{
                        marginTop: "1rem"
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

            <div className={styles.installmentPlanDetails}>
                <p>Installment Plan</p>
                
                <div 
                    className={styles.detail}
                    style={{
                        marginTop: "1.5rem"
                    }}    
                >
                    <p style={{color: "#898989"}}>Interest Rate</p>
                    <p 
                        style={{
                            marginLeft: "auto"
                        }}
                    >
                        {detailsToDisplay.installmentPlan.installmentRateAndInterval}
                    </p>
                </div>
                
                <div 
                    className={styles.detail}
                    style={{
                        marginTop: ".5rem"
                    }}    
                >
                    <p style={{color: "#898989"}}>Plan</p>
                    <p 
                        style={{
                            marginLeft: "auto"
                        }}
                    >
                        {detailsToDisplay.installmentPlan.paymentDetails}
                    </p>
                </div>

                <div 
                    className={styles.detail}
                    style={{
                        marginTop: "1rem"
                    }}    
                >
                    <p style={{fontWeight: "500"}}>Maturity Value</p>
                    <p 
                        style={{
                            marginLeft: "auto",
                            fontWeight: "500"
                        }}
                    >
                        {detailsToDisplay.installmentPlan.maturityValue}
                    </p>
                </div>
            </div>

            <div className={styles.reasonDetails}>
                <p>Reason for Loan</p>

                <p 
                    style={{
                        marginTop: "1rem"
                    }}
                >
                    {detailsToDisplay.reason !== "" ? detailsToDisplay.reason : <span style={{color: "#898989"}}>None</span> }
                </p>
            </div>

            <div className={styles.majorActionButtons}>
                <button 
                    className={`${styles.majorActionButton} ${styles.green}`}
                    type="button" 
                    style={{
                        fontSize: ".8rem",
                        fontFamily: "Inter"
                    }}
                    // onClick={onClickAccept}
                    disabled={isSubmittingAccept}
                >
                    { isSubmittingAccept ? 
                    <Loader2 
                        style={{ 
                            height: "1rem",
                            margin: 0,
                            animation: "spin 1s linear infinite",
                            width: "1rem"
                        }}/>
                    : 
                    <>Accept</>   
                    }  
                </button>

                <button 
                    className={`${styles.majorActionButton} ${styles.grey}`}
                    type="button" 
                    style={{
                        fontSize: ".8rem",
                        fontFamily: "Inter"
                    }}
                    // onClick={onClickSubmit}
                    disabled={isSubmittingDeny}
                >
                    { isSubmittingDeny ? 
                    <Loader2 
                        style={{ 
                            height: "1rem",
                            margin: 0,
                            animation: "spin 1s linear infinite",
                            width: "1rem"
                        }}/>
                    : 
                    <>Decline</>   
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