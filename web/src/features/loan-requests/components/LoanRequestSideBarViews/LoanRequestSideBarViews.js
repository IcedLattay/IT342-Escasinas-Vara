import { useState } from "react";
import LoanRequestDetailsContainer from "../LoanRequestDetails/LoanRequestDetailsContainer";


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

            </>
        );
    }
    return
}