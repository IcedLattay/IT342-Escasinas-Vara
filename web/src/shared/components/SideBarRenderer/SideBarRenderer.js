import SideBarDetails from "../overlays/SideBarDetails";
import LoanOfferViews from "../../../features/loan-offers/components/LoanOfferView/LoanOfferViews";
import LoanRequestSideBarViews from "../../../features/loan-requests/components/LoanRequestSideBarViews/LoanRequestSideBarViews";
import OfferMadeSideBarViews from "../../../features/loan-offers/components/OfferMadeSideBarViews/OfferMadeSideBarViews";

export default function SideBarRenderer({
    sideBarsContext
}) {

    function clearSideBarsContext() {
        sideBarsContext.loanOfferViewSideBar.setViewedLoanOfferId(null);
        sideBarsContext.loanOfferViewSideBar.setViewedLoanOfferDetails(null);
        sideBarsContext.loanRequestViewSideBar.setViewedLoanRequestId(null);
        sideBarsContext.loanRequestViewSideBar.setViewedLoanRequestDetails(null);
        sideBarsContext.loanOfferMadeViewSideBar.setViewedLoanOfferMadeId(null);
        sideBarsContext.loanOfferMadeViewSideBar.setViewedLoanOfferMadeDetails(null);
        sideBarsContext.loanOfferMadeViewSideBar.setViewedOfferRequestId(null);
    } 
    
    return (
        <>
            <SideBarDetails
                clearSideBarsContext={clearSideBarsContext}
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
                clearSideBarsContext={clearSideBarsContext}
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

            <SideBarDetails
                clearSideBarsContext={clearSideBarsContext}
                isOpen={sideBarsContext.loanOfferMadeViewSideBar.isOpen}
                isActive={sideBarsContext.loanOfferMadeViewSideBar.isActive}
                setIsOpen={sideBarsContext.loanOfferMadeViewSideBar.setIsOpen}
                setIsActive={sideBarsContext.loanOfferMadeViewSideBar.setIsActive}
                modalLevel={11}
            >
                <OfferMadeSideBarViews 
                    sideBarsContext={sideBarsContext}
                />
            </SideBarDetails>
        </>
    );
}