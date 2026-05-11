import styles from "./MyLoansPage.module.css";
import MyLoanGridItemContainer from "../../components/MyLoanGridItem/GridItemContainer";

export default function MyLoansPageView({
    loans,
    sideBarsContext,
    isLoading
}) {
    return (
        <div className={styles.content}>
            <p className={styles.header}>My Loans</p>

            <div className={styles.gridContainer}>
                {loans.map((loan) => (
                    <MyLoanGridItemContainer 
                        onClick={() => {
                            sideBarsContext.myLoanViewSideBar.setViewedMyLoanId(loan.id);

                            sideBarsContext.myLoanViewSideBar.setIsOpen(true);

                            setTimeout(() => {
                                sideBarsContext.myLoanViewSideBar.setIsActive(true);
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
                            <MyLoanGridItemContainer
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