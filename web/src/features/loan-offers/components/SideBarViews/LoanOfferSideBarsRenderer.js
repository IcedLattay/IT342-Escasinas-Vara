import SideBarDetails from "../../../../shared/components/overlays/SideBarDetails";
import LoanOfferDetailsContainer from "../LoanOfferView/LoanOfferDetails/LoanOfferDetailsContainer";

export default function LoanOfferSideBarsRenderer({
    sideBarsContext
}) {
    
    return (
        <>
            <SideBarDetails
                isOpen={sideBarsContext.loanOfferView.isOpen}
                isClosing={sideBarsContext.loanOfferView.isClosing}
                setIsClosing={sideBarsContext.loanOfferView.setIsClosing}
                onClose={() => {
                    sideBarsContext.loanOfferView.setIsClosing(true);
                    setTimeout(() => {
                        sideBarsContext.loanOfferView.setIsOpen(false);
                    }, 300);
                }}
                modalLevel={11}
            >
                <LoanOfferDetailsContainer 
                    onClickExit={() => {
                        sideBarsContext.loanOfferView.setIsClosing(true);
                        setTimeout(() => {
                            sideBarsContext.loanOfferView.setIsOpen(false);
                        }, 300);
                    }}
                />
            </SideBarDetails>
        </>
    );
}