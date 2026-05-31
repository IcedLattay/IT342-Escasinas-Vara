import { useState } from "react";
import IssuedLoanDetailsContainer from "../IssuedLoanDetails/IssuedLoanDetailsContainer";


export default function IssuedLoanSideBarViews({
    sideBarsContext
}) {

    const [currentView, setCurrentView] = useState("loan_details");

    if (currentView === "loan_details") {
        return (
            <>
                <IssuedLoanDetailsContainer 
                    onClickExit={() => {
                        sideBarsContext.issuedLoanViewSideBar.setIsActive(false);

                        setTimeout(() => {
                            sideBarsContext.issuedLoanViewSideBar.setIsOpen(false);
                            sideBarsContext.issuedLoanViewSideBar.setViewedIssuedLoanId(null);
                            sideBarsContext.issuedLoanViewSideBar.setViewedIssuedLoanDetails(null);
                        }, 300);
                    }}
                />
            </>
        );
    }
}