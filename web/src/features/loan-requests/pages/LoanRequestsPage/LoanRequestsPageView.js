import styles from "./LoanRequestsPage.module.css";
import RequestMadeContainer from "../../components/RequestMadeGridItem/GridItemContainer";
import HeaderContainer from "../../../../shared/components/Header/HeaderContainer";

export default function LoanRequestsPageView({
    requests,
    sideBarsContext,
    isLoading
}) {
    return (
        <div
            title="This is the requests made page"
            className={styles.content}
        >

            <HeaderContainer/>
            
            <p className={styles.header}>
                Loans Requests Made
            </p>

            {isLoading ? (

                <div className={`${styles.gridContainer} ${styles.loading}`}>
                    {Array.from({ length: 20 }).map((_, index) => (
                        <RequestMadeContainer
                            isLoading={true}
                            key={index}
                        />
                    ))}
                </div>

            ) : requests.length === 0 ? (

                <p 
                    style={{
                        fontSize: ".9rem",
                        marginTop: "auto",
                        marginBottom: "auto",
                        marginLeft: "auto",
                        marginRight: "auto",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        width: "25rem",
                        height: "2rem",
                        color: "#2d2d2d",
                        background: "#fdfefa",
                        border: "1px solid #d0d0d0",
                        borderRadius: ".5rem"
                    }}
                >
                    You haven't made any loan requests yet.
                </p>

            ) : (

                <div className={styles.gridContainer}>
                    
                    {requests.map((request) => (
                        <RequestMadeContainer
                            onClick={() => {
                                sideBarsContext.loanRequestViewSideBar.setViewedLoanRequestId(request.id);

                                sideBarsContext.loanRequestViewSideBar.setIsOpen(true);

                                setTimeout(() => {
                                    sideBarsContext.loanRequestViewSideBar.setIsActive(true);
                                }, 10);
                            }}
                            data={request}
                            key={request.id}
                        />
                    ))}

                </div>

            )}
        </div>
    );
}