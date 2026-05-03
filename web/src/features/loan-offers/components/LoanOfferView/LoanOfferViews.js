import { useState } from "react";
import LoanOfferDetailsContainer from "./LoanOfferDetails/LoanOfferDetailsContainer";


export default function LoanOfferViews({
    sideBarsContext
}) {

    const [ currentView, setCurrentView ] = useState("offer_details");

    if (currentView === "offer_details") {
        return (
            <>
                <LoanOfferDetailsContainer 
                    onClickExit={() => {
                        sideBarsContext.loanOfferView.setIsActive(true);

                        setTimeout(() => {
                            sideBarsContext.loanOfferView.setIsOpen(false);
                        }, 300);
                    }}
                    isActive={sideBarsContext.loanOfferView.isActive}
                />
            </>
        );
    } else if (currentView === "request_form") {
        return (
            <>

            </>
        );
    } else if (currentView === "confirm_request") {
        return (
            <>
            
            </>
        );
    }
}