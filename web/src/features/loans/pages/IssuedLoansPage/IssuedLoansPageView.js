import styles from "./IssuedLoansPage.module.css";
import IssuedLoanGridItemContainer from "../../components/IssuedLoanGridItem/GridItemContainer";
import HeaderContainer from "../../../../shared/components/Header/HeaderContainer";

export default function IssuedLoansPageView({
    loans,
    sideBarsContext,
    isLoading
}) {
    return (
        <div className={styles.content}>
            <HeaderContainer />

            <p className={styles.header}>
                Issued Loans
            </p>

            {isLoading ? (

                <div className={`${styles.gridContainer} ${styles.loading}`}>
                    {Array.from({ length: 20 }).map((_, index) => (
                        <IssuedLoanGridItemContainer
                            isLoading={true}
                            key={index}
                        />
                    ))}
                </div>

            ) : loans.length === 0 ? (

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
                    You haven't issued any loans yet.
                </p>

            ) : (

                <div className={styles.gridContainer}>
                    {loans.map((loan) => (
                        <IssuedLoanGridItemContainer 
                            onClick={() => {
                                sideBarsContext.issuedLoanViewSideBar.setViewedIssuedLoanId(loan.id);

                                sideBarsContext.issuedLoanViewSideBar.setIsOpen(true);

                                setTimeout(() => {
                                    sideBarsContext.issuedLoanViewSideBar.setIsActive(true);
                                }, 10);
                            }}
                            data={loan}
                            key={loan.id}
                        />
                    ))}
                </div>

            )}

        </div>
    );
}