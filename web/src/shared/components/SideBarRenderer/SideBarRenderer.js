import SideBarDetails from "../overlays/SideBarDetails";
import LoanOfferViews from "../../../features/loan-offers/components/LoanOfferView/LoanOfferViews";

export default function SideBarRenderer({
    sideBarsContext
}) {
    
    return (
        <>
            <SideBarDetails
                isOpen={sideBarsContext.loanOfferViewSideBar.isOpen}
                isActive={sideBarsContext.loanOfferViewSideBar.isActive}
                setIsOpen={sideBarsContext.loanOfferViewSideBar.setIsOpen}
                setIsActive={sideBarsContext.loanOfferViewSideBar.setIsActive}
                modalLevel={11}
            >
                <LoanOfferViews 
                    sideBarsContext={sideBarsContext}
                />
            </SideBarDetails>
        </>
    );
}