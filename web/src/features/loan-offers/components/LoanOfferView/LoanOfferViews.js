import { useState } from "react";
import LoanOfferDetailsContainer from "../LoanOfferDetails/LoanOfferDetailsContainer";
import LoanRequestFormContainer from "../../../loan-requests/components/LoanRequestForm/LoanRequestFormContainer";

export default function LoanOfferViews({
    sideBarsContext
}) {

    const [ currentView, setCurrentView ] = useState("offer_details");
    const [loanOfferDetails, setLoanOfferDetails] = useState(null);
    const [loanRequestFormData, setLoanRequestFormData] = useState({
        installmentPlan: "",
        reason: ""
    });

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
                    loanOfferDetails={{
                        data: loanOfferDetails,
                        setData: setLoanOfferDetails
                    }}
                    currentView={{
                        current: currentView,
                        setCurrent: setCurrentView
                    }}
                />
            </>
        );
    } else if (currentView === "request_form") {
        return (
            <>
                <LoanRequestFormContainer
                    loanOfferDetails={{
                        data: loanOfferDetails,
                        setData: setLoanOfferDetails
                    }}
                    isActive={sideBarsContext.loanOfferView.isActive}
                    onClickBack={() => setCurrentView("offer_details")}
                    installmentPlan={{
                        data: loanRequestFormData.installmentPlan,
                        setData: (value) => {
                            setLoanRequestFormData((prev) => ({
                                ...prev,
                                installmentPlan: value
                            }))
                        }
                    }}
                    reason={{
                        data: loanRequestFormData.reason,
                        setData: (value) => {
                            setLoanRequestFormData((prev) => ({
                                ...prev,
                                reason: value
                            }))
                        }
                    }}
                />
            </>
        );
    } else if (currentView === "confirm_request") {
        return (
            <>
            
            </>
        );
    }
}