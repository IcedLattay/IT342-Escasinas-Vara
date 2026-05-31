import SideBarDetails from "../overlays/SideBarDetails";
import LoanOfferViews from "../../../features/loan-offers/components/LoanOfferView/LoanOfferViews";
import LoanRequestSideBarViews from "../../../features/loan-requests/components/LoanRequestSideBarViews/LoanRequestSideBarViews";
import OfferMadeSideBarViews from "../../../features/loan-offers/components/OfferMadeSideBarViews/OfferMadeSideBarViews";
import IssuedLoanSideBarViews from "../../../features/loans/components/IssuedLoanSideBarViews/IssuedLoanSideBarViews";
import MyLoanSideBarViews from "../../../features/loans/components/MyLoanSideBarViews/MyLoanSideBarViews";

export default function SideBarRenderer({
    sideBarsContext,
    modalsContext
}) {

    function clearSideBarsContext() {
        sideBarsContext.loanOfferViewSideBar.setViewedLoanOfferId(null);
        sideBarsContext.loanOfferViewSideBar.setViewedLoanOfferDetails(null);

        sideBarsContext.loanRequestViewSideBar.setViewedLoanRequestId(null);
        sideBarsContext.loanRequestViewSideBar.setViewedLoanRequestDetails(null);

        sideBarsContext.loanOfferMadeViewSideBar.setViewedLoanOfferMadeId(null);
        sideBarsContext.loanOfferMadeViewSideBar.setViewedLoanOfferMadeDetails(null);
        sideBarsContext.loanOfferMadeViewSideBar.setViewedOfferRequestId(null);

        sideBarsContext.issuedLoanViewSideBar.setViewedIssuedLoanId(null);
        sideBarsContext.issuedLoanViewSideBar.setViewedIssuedLoanDetails(null);

        sideBarsContext.myLoanViewSideBar.setViewedMyLoanId(null);
        sideBarsContext.myLoanViewSideBar.setViewedMyLoanDetails(null);
        sideBarsContext.myLoanViewSideBar.setCurrentInstallmentDetails(null);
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

            <SideBarDetails
                clearSideBarsContext={clearSideBarsContext}
                isOpen={sideBarsContext.issuedLoanViewSideBar.isOpen}
                isActive={sideBarsContext.issuedLoanViewSideBar.isActive}
                setIsOpen={sideBarsContext.issuedLoanViewSideBar.setIsOpen}
                setIsActive={sideBarsContext.issuedLoanViewSideBar.setIsActive}
                modalLevel={12}
            >
                <IssuedLoanSideBarViews 
                    sideBarsContext={sideBarsContext}
                />
            </SideBarDetails>

            <SideBarDetails
                clearSideBarsContext={clearSideBarsContext}
                isOpen={sideBarsContext.myLoanViewSideBar.isOpen}
                isActive={sideBarsContext.myLoanViewSideBar.isActive}
                setIsOpen={sideBarsContext.myLoanViewSideBar.setIsOpen}
                setIsActive={sideBarsContext.myLoanViewSideBar.setIsActive}
                modalLevel={12}
            >
                <MyLoanSideBarViews 
                    sideBarsContext={sideBarsContext}
                    modalsContext={modalsContext}
                />
            </SideBarDetails>
        </>
    );
}