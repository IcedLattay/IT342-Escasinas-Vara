import { useContext, useEffect, useState } from "react";
import LoanRequestDetailsView from "./LoanRequestDetailsView";
import { SideBarViewsContext } from "../../../../shared/context/SideBarViewsContext";
import { AuthContext } from "../../../../security/AuthContext";
import { formatBigDecimal, formatInterestRate } from "../../../../shared/utils/FormatterFunctions";
import { fetchRequestMade } from "../../api/LoanRequestsService";

export default function LoanRequestDetailsContainer({
    currentView
}) {

    const { wallet } = useContext(AuthContext);
    const sideBarsContext = useContext(SideBarViewsContext);

    const [detailsToDisplay, setDetailsToDisplay] = useState(null);

    useEffect(() => {
        if (sideBarsContext.loanRequestViewSideBar.viewedLoanRequestDetails) return;

        async function fetchLoanRequestDetailsOnMount(params) {
            try {
                const res = await fetchRequestMade(sideBarsContext.loanRequestViewSideBar.viewedLoanRequestId);
                const loanRequest = res.data.data.loanRequest;
    
                // const loanRequest = {
                //     installmentPlans: [
                //         {
                //             installmentAmount: "1575.00000000",
                //             value: "5.00",
                //             installmentsCount: 2,
                //             rateInterval: "Monthly",
                //             maturityValue: "3150.00000000",
                //             id: 11
                //         }
                //     ],
                //     offerOwner: {
                //         firstname: "Tu",
                //         lastname: "Vuelo"
                //     },
                //     requestOwner: {
                //         firstname: "Linda",
                //         lastname: "Walker"
                //     },
                //     loanTerm: 2,
                //     installmentPlanId: 11,
                //     status: "pending",
                //     reason: "womp wompp",
                //     loanAmount: "3000.00",
                //     id: 8
                // };
    
                sideBarsContext.loanRequestViewSideBar.setViewedLoanRequestDetails(loanRequest);
            } catch (err) {
                console.log(err);
            }
        }

        fetchLoanRequestDetailsOnMount();
        
    }, [])
     
    useEffect(() => {
        if (!sideBarsContext.loanRequestViewSideBar.viewedLoanRequestDetails) return;

        const loanRequestData = sideBarsContext.loanRequestViewSideBar.viewedLoanRequestDetails;

        // fallback data if d ko mag run sa backend
        const walletData = wallet ? wallet : {
            currency: "PHP"
        };

        const formattedLoanRequestDetails = formatLoanRequestDetails(loanRequestData, walletData);

        setDetailsToDisplay(formattedLoanRequestDetails);
    },[sideBarsContext.loanRequestViewSideBar.viewedLoanRequestDetails]);

    function formatLoanRequestDetails(loanRequestData, walletData) {
    
        const selectedInstallmentPlan = loanRequestData.installmentPlans.find(plan => plan.id === loanRequestData.installmentPlanId);
        
        const installmentPlan = {
            installmentRateAndInterval: `${selectedInstallmentPlan.rateInterval} · ${formatInterestRate(selectedInstallmentPlan.value)}%`,
            paymentDetails: `${walletData.currency} ${formatBigDecimal(selectedInstallmentPlan.installmentAmount)} x ${selectedInstallmentPlan.installmentsCount}`,
            maturityValue: `${walletData.currency} ${formatBigDecimal(selectedInstallmentPlan.maturityValue)}`
        };

        return {
            requestOwner: {
                name: `${loanRequestData.requestOwner.firstname} ${loanRequestData.requestOwner.lastname}`,
                photoURL: "https://i.pinimg.com/1200x/a5/79/e2/a579e2197b5d18b07800d8cfb0163c8f.jpg"
            },
            offerOwner: {
                name: `${loanRequestData.offerOwner.firstname} ${loanRequestData.offerOwner.lastname}`,
                photoURL: "https://i.pinimg.com/736x/a4/2a/57/a42a571ae6268294ff6931e6b41d06cf.jpg"
            },
            loanAmount: `${walletData.currency} ${formatBigDecimal(loanRequestData.loanAmount)}`,
            loanTerm: `${loanRequestData.loanTerm} months`,
            installmentPlan: installmentPlan,
            reason: loanRequestData.reason,
            status: loanRequestData.status
        };
    }
    return (
        <LoanRequestDetailsView 
            detailsToDisplay={detailsToDisplay}
            isActive={sideBarsContext.loanRequestViewSideBar.isActive}
            onClickExit={() => {
                sideBarsContext.loanRequestViewSideBar.setIsActive(false);

                setTimeout(() => {
                    sideBarsContext.loanRequestViewSideBar.setIsOpen(false);
                    sideBarsContext.loanRequestViewSideBar.setViewedLoanRequestId(null);
                    sideBarsContext.loanRequestViewSideBar.setViewedLoanRequestDetails(null);
                }, 300);
            }}
            currentView={currentView}
        />
    );
}