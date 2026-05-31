import styles from "./OfferRequests.module.css";
import loadingStyles from "../../../../shared/styles/LoadingComponents.module.css";
import ExitOverlayButton from "../../../../shared/components/ExitOverlayButton/ExitOverlayButton";
import ProfilePicture from "../../../../shared/components/ProfilePicture/ProfilePicture";

export default function OfferRequestsView({
    sideBarsContext,
    isActive,
    onClickExit,
    detailsToDisplay,
    isLoading,
    currentView
}) {

    if (isLoading || !detailsToDisplay) {
        return (
            <div className={`${styles.content} ${isActive ? styles.active : ""}`}>
                <div 
                    className={`${styles.loadingDetail} ${loadingStyles.loading}`}
                    style={{
                        margin: "6rem 1.5rem 0 1.5rem",
                        height: "3rem",
                        width: "70%"
                    }}
                />

                <div 
                    className={`${styles.loadingDetail} ${loadingStyles.loading}`}
                    style={{
                        height: "10rem",
                        margin: "1rem 1.5rem 0 1.5rem",
                    }}
                />
                
                <div 
                    className={`${styles.loadingDetail} ${loadingStyles.loading}`}
                    style={{
                        height: "10rem",
                        margin: "1rem 1.5rem 0 1.5rem",
                    }}
                />
                
                <div 
                    className={`${styles.loadingDetail} ${loadingStyles.loading}`}
                    style={{
                        height: "10rem",
                        margin: "1rem 1.5rem 0 1.5rem",
                    }}
                />
            </div>
        );
    }

    return (
        <div className={`${styles.content} ${isActive ? styles.active : ""}`}>
            
            <div className={styles.header}>
                <p
                    style={{
                        fontSize: "1.5rem",
                        marginTop: "0.5rem"
                    }}
                >{detailsToDisplay.header}</p>
            </div>

            <div className={styles.list}>
                <p
                    style={{
                        fontSize: "1.1rem",
                        margin: "1rem 1.5rem 0 1.5rem"
                    }}
                >Requests</p>

                <div className={styles.requests}>

                    {/* Requests Mapping */}

                    { detailsToDisplay.requests.map((request) => (
                        <div 
                            className={styles.requestContainer}
                            onClick={() => {
                                sideBarsContext.loanOfferMadeViewSideBar.setViewedOfferRequestId(request.id);

                                currentView.setCurrent("offer_request_details");
                            }}    
                        >
                            <div className={styles.requestOwnerProfileContainer}>
                                <p>Request from</p>

                                <div className={styles.requestOwnerProfile}>
                                    <ProfilePicture 
                                        sizeInRem={1.3}
                                        photoURL={request.owner.photoURL}
                                    />

                                    <p>{request.owner.name}</p>
                                </div>
                            </div>

                            <div className={styles.details}>
                                <div 
                                    className={styles.detail}
                                    style={{
                                        marginTop: ".5rem"
                                    }}    
                                >
                                    <p style={{color: "#898989"}}>Interest Rate</p>
                                    <p 
                                        style={{
                                            marginLeft: "auto"
                                        }}
                                    >
                                        {
                                            detailsToDisplay.installmentPlans.find(
                                                plan => plan.id === request.installmentPlanId
                                            )?.installmentRateAndInterval
                                        } 
                                    </p>
                                </div>

                                <div 
                                    className={styles.detail}
                                    style={{
                                        marginTop: ".5rem",
                                        paddingBottom: ".75rem",
                                        borderBottom: "1px solid #c3c3c3"
                                    }}    
                                >
                                    <p style={{color: "#898989"}}>Installment Plan</p>
                                    <p 
                                        style={{
                                            marginLeft: "auto"
                                        }}
                                    >
                                        {
                                            detailsToDisplay.installmentPlans.find(
                                                plan => plan.id === request.installmentPlanId
                                            )?.paymentDetails
                                        } 
                                    </p>
                                </div>

                                <p
                                    style={{
                                        marginTop: ".75rem"
                                    }}
                                >Reason for Loan</p>

                                <p
                                    style={{
                                        marginTop: ".5rem",
                                        overflow: "hidden",
                                        whiteSpace: "nowrap",
                                        textOverflow: "ellipsis",
                                        color: "#898989"
                                    }}
                                >
                                    {request.reason}
                                </p>
                            </div>
                        </div>
                    ))

                    }
                </div>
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