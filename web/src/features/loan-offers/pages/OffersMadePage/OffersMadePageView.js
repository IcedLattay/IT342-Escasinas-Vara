import styles from "./OffersMadePage.module.css";
import AddIcon from "../../../../shared/assets/vector-assets/AddIcon";
import OffersMadeContainer from "../../components/OfferMadeGridItem/GridItemContainer";
import Modal from "../../../../shared/components/overlays/Modal";
import MakeLoanOfferContainer from "../../components/MakeLoanOfferModal/MakeLoanOfferContainer";

export default function OffersMadePageView({
    sideBarsContext,
    makeLoanOfferModal,
    loanOffersMade,
    isLoading
}) {
    return (
        <div 
            title="This is the loan offers made page"
            className={styles.content}
        >   
            <div className={styles.headerContainer}>
                <p className={styles.text}>Loan Offers Made</p>

                <div 
                    className={styles.createOfferButton}
                    onClick={() => makeLoanOfferModal.setIsOpen(true)}
                >
                    <AddIcon width={.55} height={.55} />
                    
                    <p style={{fontSize: ".9rem"}}>Make a loan offer</p>
                </div>
            </div>

            <div className={`${styles.gridContainer}`}>
                
                { loanOffersMade.loanOffersMade.map((loanOffer) => (
                    <OffersMadeContainer
                        onClick={() => {
                            sideBarsContext.loanOfferMadeViewSideBar.setViewedLoanOfferMadeId(loanOffer.id);

                            sideBarsContext.loanOfferMadeViewSideBar.setIsOpen(true);

                            setTimeout(() => {
                                sideBarsContext.loanOfferMadeViewSideBar.setIsActive(true);
                            }, 10)
                        }}
                        data={loanOffer} 
                        key={loanOffer.id}
                    />
                ))}
        
            </div>

            { isLoading &&
            <div className={`${styles.gridContainer} ${styles.loading}`}>
                {Array.from({ length: 20 }).map(
                    (_, index) => (
                        <OffersMadeContainer
                            isLoading={true}
                        />
                    )
                )}
            </div>
            }

            <Modal
                isOpen={makeLoanOfferModal.isOpen}
                onClose={() => makeLoanOfferModal.setIsOpen(false)}
                modalLevel={11}
            >
                <MakeLoanOfferContainer 
                    onExit={() => makeLoanOfferModal.setIsOpen(false)}
                    loanOffersMade={loanOffersMade}
                />
            </Modal>
        </div>
    );
}