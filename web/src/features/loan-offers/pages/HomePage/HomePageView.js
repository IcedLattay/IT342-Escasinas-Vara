import styles from "./HomePage.module.css";
import Envelope from "../../../../shared/assets/vector-assets/Envelope";
import LoanOfferContainer from "../../components/LoanOfferGridItem/GridItemContainer";
import HeaderContainer from "../../../../shared/components/Header/HeaderContainer";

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

            <HeaderContainer />
            
            <p className={styles.header}>Discover Offers</p>

            {isLoading ? (

                <div className={`${styles.gridContainer} ${styles.loading}`}>
                    {Array.from({ length: 20 }).map((_, index) => (
                        <LoanOfferContainer
                            isLoading={true}
                            key={index}
                        />
                    ))}
                </div>

            ) : offers.length === 0 ? (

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
                    No offers available at the moment. Come back later!
                </p>

            ) : (

                <div className={styles.gridContainer}>
                    {offers.map((offer) => (
                        <LoanOfferContainer
                            onClick={() => {
                                sideBarsContext.loanOfferViewSideBar.setViewedLoanOfferId(offer.id);

                                sideBarsContext.loanOfferViewSideBar.setIsOpen(true);

                                setTimeout(() => {
                                    sideBarsContext.loanOfferViewSideBar.setIsActive(true);
                                }, 10);
                            }}
                            data={offer}
                            key={offer.id}
                        />
                    ))}
                </div>

            )}
        </div>
    );
}