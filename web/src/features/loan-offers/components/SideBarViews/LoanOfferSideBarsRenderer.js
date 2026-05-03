import SideBarDetails from "../../../../shared/components/overlays/SideBarDetails";
import LoanOfferViews from "../LoanOfferView/LoanOfferViews";

export default function LoanOfferSideBarsRenderer({
    sideBarsContext
}) {
    
    return (
        <>
            <SideBarDetails
                isOpen={sideBarsContext.loanOfferView.isOpen}
                isActive={sideBarsContext.loanOfferView.isActive}
                setIsOpen={sideBarsContext.loanOfferView.setIsOpen}
                setIsActive={sideBarsContext.loanOfferView.setIsActive}
                modalLevel={11}
            >
                <LoanOfferViews 
                    sideBarsContext={sideBarsContext}
                />
            </SideBarDetails>
        </>
    );
}