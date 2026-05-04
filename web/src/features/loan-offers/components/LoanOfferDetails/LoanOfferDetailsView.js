import styles from "./LoanOfferDetails.module.css";
import loadingStyles from "../../../../shared/styles/LoadingComponents.module.css";
import ExitOverlayButton from "../../../../shared/components/ExitOverlayButton/ExitOverlayButton";
import ProfilePicture from "../../../../shared/components/ProfilePicture/ProfilePicture";

export default function LoanOfferDetailsView({
    isActive,
    onClickExit,
    detailsToDisplay,
    isLoading,
    currentView
}) {

    if (isLoading || !detailsToDisplay) {
        return (
            <div className={`${styles.content} ${isActive ? styles.active : ""}`}>
                <div className={styles.headerLoading}>
                    <div className={`${styles.ownerProfileLoading} ${loadingStyles.loading}`}/>
                    <div 
                        className={`${styles.loadingDetail} ${loadingStyles.loading}`}
                        style={{
                            flex: "0.4"
                        }}
                    />
                </div>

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
                <div className={styles.ownerProfile}>
                    <ProfilePicture 
                        sizeInRem={1.5}
                        photoURL={detailsToDisplay.owner.photoURL}
                    />

                    <p>{detailsToDisplay.owner.name}</p>
                </div>
                    
                <p
                    style={{
                        fontSize: "1.5rem",
                        marginTop: "0.5rem"
                    }}
                >{detailsToDisplay.header}</p>
            </div>

            
            <div className={styles.details}>
                <p>Loan Details</p>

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

            <div className={styles.interestPlansDetails}>
                <p>Installment Plans</p>

                <div className={styles.interestPlansList}>
                    {detailsToDisplay?.installmentPlans.map((plan, index) => (
                        <div 
                            key={index}
                            className={`${styles.interestPlansDetail} ${index !== 0 ? styles.next : ""}`}
                        >
                            <p>{plan.installmentRateAndInterval}</p>
                            <p 
                                style={{
                                    marginLeft: "auto"
                                }}
                            >
                                {plan.paymentDetails}
                            </p>
                        </div>
                    ))}
                </div>
                
            </div>

            <button 
                className={styles.majorActionButton}
                type="submit" 
                style={{
                    fontSize: ".8rem",
                    fontFamily: "Inter"
                }}
                onClick={() => currentView.setCurrent("request_form")}
            >
                <>Request to Loan</>   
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