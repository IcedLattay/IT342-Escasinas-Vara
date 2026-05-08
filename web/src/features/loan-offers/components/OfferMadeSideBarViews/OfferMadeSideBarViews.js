import { useState } from "react";
import OfferRequestsContainer from "../OfferRequests/OfferRequestsContainer";
import OfferRequestDetailsContainer from "../OfferRequestDetails/OfferRequestDetailsContainer";


export default function OfferMadeSideBarViews({
    sideBarsContext
}) {

    const [currentView, setCurrentView] = useState("offer_requests");

    if (currentView === "offer_requests") {
        return (
            <>
                <OfferRequestsContainer 
                    currentView={{
                        current: currentView,
                        setCurrent: setCurrentView
                    }}
                />
            </>
        );
    } else if (currentView === "offer_request_details") {
        return (
            <>
                <OfferRequestDetailsContainer 
                    currentView={{
                        current: currentView,
                        setCurrent: setCurrentView
                    }}
                    closeSideBar={() => {
                        sideBarsContext.loanOfferMadeViewSideBar.setIsActive(false);

                        setTimeout(() => {
                            sideBarsContext.loanOfferMadeViewSideBar.setIsOpen(false);
                        }, 300)
                    }}
                    openIssuedLoanViewSideBar={() => {
                        sideBarsContext.issuedLoanViewSideBar.setIsOpen(true);

                        requestAnimationFrame(() => {
                            sideBarsContext.issuedLoanViewSideBar.setIsActive(true);
                        });
                    }}
                />
            </>
        );
    }
}