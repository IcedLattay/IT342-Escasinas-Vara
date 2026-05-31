import styles from "./LoanOfferDetails.module.css";
import loadingStyles from "../../../../shared/styles/LoadingComponents.module.css";
import ExitOverlayButton from "../../../../shared/components/ExitOverlayButton/ExitOverlayButton";
import ProfilePicture from "../../../../shared/components/ProfilePicture/ProfilePicture";

export default function LoanOfferDetailsView({
    isActive,
    onClickExit,
    detailsToDisplay,
    isLoading,
    currentView,
    onClickInquire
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
                        sizeInRem={1.3}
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

            <div className={styles.majorActionButtons}>

                <button 
                    className={`${styles.majorActionButton} ${styles.green} ${styles.continueButton}`}
                    type="button" 
                    style={{
                        fontSize: ".8rem",
                        fontFamily: "Inter"
                    }}
                    onClick={() => currentView.setCurrent("request_form")}
                >
                    <>Request to Loan</>   
                </button>

                <button 
                    className={`${styles.majorActionButton} ${styles.grey} ${styles.inquireButton}`}
                    type="button" 
                    style={{
                        fontSize: ".8rem",
                        fontFamily: "Inter"
                    }}
                    onClick={onClickInquire}
                >
                    <svg width="1.2rem" height="1.2rem" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 13.5997 2.37562 15.1116 3.04346 16.4525C3.22094 16.8088 3.28001 17.2161 3.17712 17.6006L2.58151 19.8267C2.32295 20.793 3.20701 21.677 4.17335 21.4185L6.39939 20.8229C6.78393 20.72 7.19121 20.7791 7.54753 20.9565C8.88837 21.6244 10.4003 22 12 22Z" stroke="#767676" stroke-width="2"/>
                        <path d="M8 10.5H16" stroke="#767676" stroke-width="2" stroke-linecap="round"/>
                        <path d="M8 14H13.5" stroke="#767676" stroke-width="2" stroke-linecap="round"/>
                    </svg>
                </button>
            </div>
            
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