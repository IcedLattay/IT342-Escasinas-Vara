import { useState } from "react";
import MyLoanDetailsContainer from "../MyLoanDetails/MyLoanDetailsContainer";

export default function MyLoanSideBarViews({
    sideBarsContext,
    modalsContext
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
                            sideBarsContext.myLoanViewSideBar.setCurrentInstallmentDetails(null);
                        }, 300);
                    }}
                    onClickPayInstallment={() => {
                        modalsContext.payLoanModal.setIsOpen(true);
                    }}
                />
            </>
        );
    }
}