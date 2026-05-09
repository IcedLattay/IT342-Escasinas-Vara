import styles from "./IssuedLoansPage.module.css";
import IssuedLoanGridItemContainer from "../../components/IssuedLoanGridItem/GridItemContainer";

export default function IssuedLoansPageView({
    loans,
    sideBarsContext,
    isLoading
}) {
    return (
        <div className={styles.content}>
            <p className={styles.header}>Issued Loans</p>

            <div className={styles.gridContainer}>
                {loans.map((loan) => (
                    <IssuedLoanGridItemContainer 
                        onClick={() => {
                            sideBarsContext.issuedLoanViewSideBar.setViewedIssuedLoanId(loan.id);

                            sideBarsContext.issuedLoanViewSideBar.setIsOpen(true);

                            setTimeout(() => {
                                sideBarsContext.issuedLoanViewSideBar.setIsActive(true);
                            }, 10)
                        }}
                        data={loan}
                        key={loan.id}
                    />
                ))}
            </div>

            { isLoading && (
                <div className={`${styles.gridContainer} ${styles.loading}`}>
                    {Array.from({ length: 20 }).map(
                        (_, index) => (
                            <IssuedLoanGridItemContainer
                                isLoading={true}
                                key={index}
                            />
                        )
                    )}
                </div>
            )}
        </div>
    );
}