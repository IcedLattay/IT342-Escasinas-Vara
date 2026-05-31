import { useState } from "react";
import LoanRequestDetailsContainer from "../LoanRequestDetails/LoanRequestDetailsContainer";
import LoanRequestEditFormContainer from "../LoanRequestEditForm/LoanRequestEditFormContainer";


export default function LoanRequestSideBarViews({
    sideBarsContext
}) {
    
    
    const [ currentView, setCurrentView ] = useState("request_details");
    const [loanRequestFormData, setLoanRequestFormData] = useState({
        installmentPlan: "",
        reason: ""
    });

    if (currentView === "request_details") {
        return (
            <>
                <LoanRequestDetailsContainer 
                    currentView={{
                        current: currentView,
                        setCurrent: setCurrentView
                    }}
                />
            </>
        );
    } else if (currentView === "request_edit_form") {
        return (
            <>
                <LoanRequestEditFormContainer
                    onClickBack={() => setCurrentView("request_details")}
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
    }
    return
}