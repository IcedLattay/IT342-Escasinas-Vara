import { useState } from "react";
import MyLoanDetailsContainer from "../MyLoanDetails/MyLoanDetailsContainer";

export default function MyLoanSideBarViews({
    sideBarsContext
}) {

    const [currentView, setCurrentView] = useState("loan_details");

    if (currentView === "loan_details") {
        return (
            <>
                <MyLoanDetailsContainer 
                    onClickExit={() => {
                        sideBarsContext.myLoanViewSideBar.setIsActive(false);

                        setTimeout(() => {
                            sideBarsContext.myLoanViewSideBar.setIsOpen(false);
                            sideBarsContext.myLoanViewSideBar.setViewedMyLoanId(null);
                            sideBarsContext.myLoanViewSideBar.setViewedMyLoanDetails(null);
                        }, 300);
                    }}
                />
            </>
        );
    }
}