import SideBarDetails from "../overlays/SideBarDetails";
import LoanOfferViews from "../../../features/loan-offers/components/LoanOfferView/LoanOfferViews";
import LoanRequestSideBarViews from "../../../features/loan-requests/components/LoanRequestSideBarViews/LoanRequestSideBarViews";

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

            <SideBarDetails
                isOpen={sideBarsContext.loanRequestViewSideBar.isOpen}
                isActive={sideBarsContext.loanRequestViewSideBar.isActive}
                setIsOpen={sideBarsContext.loanRequestViewSideBar.setIsOpen}
                setIsActive={sideBarsContext.loanRequestViewSideBar.setIsActive}
                modalLevel={12}
            >
                <LoanRequestSideBarViews 
                    sideBarsContext={sideBarsContext}
                />
            </SideBarDetails>
        </>
    );
}