import ExitOverlayButton from "../../../../shared/components/ExitOverlayButton/ExitOverlayButton";
import ProfilePicture from "../../../../shared/components/ProfilePicture/ProfilePicture";
import styles from "./LoanRequestDetails.module.css";
import loadingStyles from "../../../../shared/styles/LoadingComponents.module.css";

export default function LoanRequestDetailsView({
    isActive,
    detailsToDisplay,
    onClickExit,
    currentView
}) {

    if (!detailsToDisplay) {
        return (
            <div className={`${styles.content} ${isActive ? styles.active : ""}`}>
                <div className={`${styles.headerLoading} ${styles.loadingDetail} ${loadingStyles.loading}`}/>

                <div 
                    className={`${styles.loadingDetail} ${loadingStyles.loading}`}
                    style={{
                        margin: "1rem 1.5rem 0 1.5rem",
                        flex: "0.2"
                    }}
                />

                <div 
                    className={`${styles.loadingDetail} ${loadingStyles.loading}`}
                    style={{
                        margin: "1rem 1.5rem 0 1.5rem",
                        flex: "0.3"
                    }}
                />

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
    
    return (
        <div className={`${styles.content} ${isActive ? styles.active : ""}`}>
            <div className={styles.header}>
                <p style={{fontSize: "1.1rem"}}>Request Details</p>
                
                <p style={{marginLeft: "auto", color: "#898989"}}>{detailsToDisplay.status}</p>
            </div>

            <div className={styles.loanDetails}>
                <div className={styles.userProfileContainer}>
                    <p>Request from</p>

                    <div className={styles.userProfile}>
                        <ProfilePicture 
                            sizeInRem={1.2}
                            photoURL={detailsToDisplay.requestOwner.photoURL}
                        />

                        <p>{detailsToDisplay.requestOwner.name}</p>
                    </div>
                </div>

                <div 
                    className={styles.userProfileContainer}
                    style={{
                        marginTop: ".5rem"
                    }}
                >
                    <p>Request to</p>

                    <div className={styles.userProfile}>
                        <ProfilePicture 
                            sizeInRem={1.2}
                            photoURL={detailsToDisplay.offerOwner.photoURL}
                        />

                        <p>{detailsToDisplay.offerOwner.name}</p>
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

            <button 
                className={styles.majorActionButton}
                type="button" 
                style={{
                    fontSize: ".8rem",
                    fontFamily: "Inter"
                }}
                onClick={() => currentView.setCurrent("request_edit_form")}
            >
                <>Edit</>   
            </button>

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