import styles from "./HomePage.module.css";
import Envelope from "../../../../shared/assets/vector-assets/Envelope";
import LoanOfferContainer from "../../components/LoanOfferGridItem/GridItemContainer";

export default function HomePageView({
    offers,
    sideBarsContext,
    isLoading
}) {

    return (
        <div 
            title="This is the home page"
            className={styles.content}
        >   
            <p className={styles.header}>Discover Offers</p>
            <div className={`${styles.gridContainer}`}>
                
                {offers.map((offer) => (
                    <LoanOfferContainer
                        onClick={() => {
                            sideBarsContext.viewedLoanOfferId.setValue(offer.id);

                            sideBarsContext.loanOfferView.setIsOpen(true);

                            setTimeout(() => {
                                sideBarsContext.loanOfferView.setIsActive(true);
                            }, 10)
                        }}
                        data={offer}
                        key={offer.id}
                    />
                ))}
                
            </div>

            {isLoading && (
                <div className={`${styles.gridContainer} ${styles.loading}`}>
                    {Array.from({ length: 20 }).map(
                        (_, index) => (
                            <LoanOfferContainer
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