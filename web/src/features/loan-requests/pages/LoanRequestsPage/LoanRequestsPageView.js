import styles from "./LoanRequestsPage.module.css";
import RequestMadeContainer from "../../components/RequestMadeGridItem/GridItemContainer";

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
            <p className={styles.header}>Loans Requests Made</p>
            <div className={`${styles.gridContainer}`}>
                
                {requests.map((request) => (
                    <RequestMadeContainer
                        // onClick={() => {
                        //     sideBarsContext.loanOfferViewSideBar.setViewedLoanOfferId(offer.id);

                        //     sideBarsContext.loanOfferViewSideBar.setIsOpen(true);

                        //     setTimeout(() => {
                        //         sideBarsContext.loanOfferViewSideBar.setIsActive(true);
                        //     }, 10)
                        // }}
                        data={request}
                        key={request.id}
                    />
                ))}
                
            </div>

            {isLoading &&
            <div className={`${styles.gridContainer} ${styles.loading}`}>
                {Array.from({ length: 20 }).map(
                    (_, index) => (
                        <RequestMadeContainer
                            isLoading={true}
                        />
                    )
                )}
            </div>
            }
        </div>
    );
}