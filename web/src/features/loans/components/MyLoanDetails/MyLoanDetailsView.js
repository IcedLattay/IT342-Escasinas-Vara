import ExitOverlayButton from "../../../../shared/components/ExitOverlayButton/ExitOverlayButton";
import styles from "./MyLoanDetails.module.css";
import loadingStyles from "../../../../shared/styles/LoadingComponents.module.css";

export default function MyLoanDetailsView({
    isActive,
    onClickExit,
    onClickPayInstallment,
    detailsToDisplay,
    isLoading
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
                        height: "15rem",
                        margin: "1rem 1.5rem 0 1.5rem",
                    }}
                />
                
                <div 
                    className={`${styles.loadingDetail} ${loadingStyles.loading}`}
                    style={{
                        height: "7rem",
                        margin: "1rem 1.5rem 0 1.5rem",
                    }}
                />
                
                <div 
                    className={`${styles.loadingDetail} ${loadingStyles.loading}`}
                    style={{
                        height: "7rem",
                        margin: "1rem 1.5rem 0 1.5rem",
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
                        {detailsToDisplay.installmentRateAndInterval}
                    </p>
                </div>


                <div 
                    className={styles.detail}
                    style={{
                        marginTop: "1.5rem"
                    }}    
                >
                    <p>
                        Loan started on <span style={{fontWeight: "500"}}>{detailsToDisplay.startedAt}</span></p>
                </div>

                <div 
                    className={styles.detail}
                    style={{
                        marginTop: ".5rem"
                    }}    
                >
                    <p>Loan ends on <span style={{fontWeight: "500"}}>{detailsToDisplay.endsAt}</span></p>
                </div>
            </div>

            <div className={styles.list}>
                <p
                    style={{
                        fontSize: "1.1rem",
                        margin: "1rem 1.5rem 0 1.5rem"
                    }}
                >Requests</p>

                <div className={styles.installments}>

                    {/* Installments Mapping */}

                    { detailsToDisplay.installments.map((installment, i) => (
                        <div 
                            className={`${styles.installmentContainer} ${installment.status === "paid" ? styles.paid : ""} ${ installment.status !== "paid" && i === 0 ? styles.current : ""}`}
                        >
                            <p
                                style={{
                                    position: "absolute",
                                    top: "1rem",
                                    right: "1rem",
                                    color: installment.status === "overdue" ? "#b01717" : "#898989"
                                }}
                            >{installment.status}</p>

                            <p>Due on {installment.dueAt}</p>   
                            
                            <p style={{ marginTop: ".25rem" }}>Installment Amount: {installment.installmentAmount}</p>  

                            <div
                                style={{
                                    display: "flex",
                                    marginTop: "1rem",
                                    borderRadius: ".5rem",
                                    height: "1.5rem",
                                    background: installment.status === "paid" ? "rgb(219, 219, 219)" : "#c9c9c9",
                                    overflow: "hidden"
                                }}
                            >
                                
                                <div
                                    style={{
                                        background: installment.status === "paid" ? "#c5c6bf" : "#a8bb5e",
                                        width: `${installment.percent}%`
                                    }}
                                />
                            </div> 

                            <div
                                style={{
                                    marginTop: i === 0 ? "1rem" : ".5rem",
                                    display: "flex",
                                    alignItems: "end"
                                }}
                            >
                                <p 
                                    style={{
                                        fontWeight: "500"
                                    }}
                                >Remaining Amount: {installment.remainingAmount}</p>

                                { i === 0 && 
                                <p
                                    style={{
                                        background: "#8ea43e",
                                        marginLeft: "auto",
                                        padding: ".25rem .5rem",
                                        borderRadius: "1rem",
                                        color: "#fff"
                                    }}
                                >Current</p>
                                }
                            </div>
                        </div>
                    ))

                    }
                </div>
            </div>

            <button 
                className={styles.majorActionButton}
                type="button" 
                style={{
                    fontSize: ".8rem",
                    fontFamily: "Inter"
                }}
                onClick={onClickPayInstallment}
            >
                <>Pay current installment</>   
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