import styles from "./MyLoansPage.module.css";
import MyLoanGridItemContainer from "../../components/MyLoanGridItem/GridItemContainer";
import HeaderContainer from "../../../../shared/components/Header/HeaderContainer";

export default function MyLoansPageView({
    loans,
    sideBarsContext,
    isLoading
}) {
    return (
        <div className={styles.content}>

            <HeaderContainer />
            
            <p className={styles.header}>
                My Loans
            </p>

            {isLoading ? (

                <div className={`${styles.gridContainer} ${styles.loading}`}>
                    {Array.from({ length: 20 }).map((_, index) => (
                        <MyLoanGridItemContainer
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
                    You don't have any active loans yet.
                </p>

            ) : (

                <div className={styles.gridContainer}>
                    {loans.map((loan) => (
                        <MyLoanGridItemContainer 
                            onClick={() => {
                                sideBarsContext.myLoanViewSideBar.setViewedMyLoanId(loan.id);

                                sideBarsContext.myLoanViewSideBar.setIsOpen(true);

                                setTimeout(() => {
                                    sideBarsContext.myLoanViewSideBar.setIsActive(true);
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