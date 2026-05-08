import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../../../security/AuthContext";
import { MessageOverlayContext } from "../../../../shared/context/MessageOverlayContext";
import { SideBarViewsContext } from "../../../../shared/context/SideBarViewsContext";
import { PagesContext } from "../../../../shared/context/PagesContext";
import { formatBigDecimal, formatInterestRate } from "../../../../shared/utils/FormatterFunctions";
import OfferRequestDetailsView from "./OfferRequestDetailsView";
import { acceptRequest, declineRequest } from "../../../loan-requests/api/LoanRequestsService";



export default function OfferRequestDetailsContainer({
    currentView,
    closeSideBar,
    openIssuedLoanViewSideBar
}) {

    const { wallet } = useContext(AuthContext);
    const messageOverlayContext = useContext(MessageOverlayContext);
    const sideBarsContext = useContext(SideBarViewsContext);
    const pagesContext = useContext(PagesContext);

    const [detailsToDisplay, setDetailsToDisplay] = useState(null);
    const [isSubmittingAccept, setIsSubmittingAccept] = useState(false);
    const [isSubmittingDeny, setIsSubmittingDeny] = useState(false);

    useEffect(() => {
        if (!sideBarsContext.loanOfferMadeViewSideBar.viewedLoanOfferMadeDetails) return;

        // fallback data if d ko mag run sa backend
        const walletData = wallet ? wallet : {
            currency: "PHP"
        };

        const offerMadeData = sideBarsContext.loanOfferMadeViewSideBar.viewedLoanOfferMadeDetails;

        const selectedRequest = offerMadeData.requests.find(request => request.id === sideBarsContext.loanOfferMadeViewSideBar.viewedOfferRequestId);
        const requestInstallmentPlan = offerMadeData.installmentPlans.find(plan => plan.id === selectedRequest.installmentPlanId);

        const loanRequestData = {
            loanAmount: offerMadeData.loanAmount,
            loanTerm: offerMadeData.loanTerm,
            request: selectedRequest,
            installmentPlan: requestInstallmentPlan
        };

        const formattedLoanRequestDetails = formatLoanRequestDetails(loanRequestData, walletData);

        setDetailsToDisplay(formattedLoanRequestDetails);
    }, [sideBarsContext.loanOfferMadeViewSideBar.viewedLoanOfferMadeDetails]);

    function formatLoanRequestDetails(loanRequestData, walletData) {

        return {
            owner: {
                name: `${loanRequestData.request.owner.firstname} ${loanRequestData.request.owner.lastname}`,
                photoURL: "https://i.pinimg.com/1200x/a5/79/e2/a579e2197b5d18b07800d8cfb0163c8f.jpg"
            },
            loanAmount: `${walletData.currency} ${formatBigDecimal(loanRequestData.loanAmount)}`,
            loanTerm: `${loanRequestData.loanTerm} months`,
            installmentPlan: {
                installmentRateAndInterval: `${loanRequestData.installmentPlan.rateInterval} · ${formatInterestRate(loanRequestData.installmentPlan.value)}%`,
                paymentDetails: `${walletData.currency} ${formatBigDecimal(loanRequestData.installmentPlan.installmentAmount)} x ${loanRequestData.installmentPlan.installmentCount}`,
                maturityValue: `${walletData.currency} ${formatBigDecimal(loanRequestData.installmentPlan.maturityValue)}`
            },
            reason: loanRequestData.request.reason
        };
    }

    async function handleOnClickAcceptRequest() {
        setIsSubmittingAccept(true)

        try {
            const res = await acceptRequest(sideBarsContext.loanOfferMadeViewSideBar.viewedOfferRequestId);
            const loan = res.data.data.loan;
            
            // const loan = {
            //     loanAmount: "3000.00",
            //     loanTerm: 10,
            //     installmentPlan: {
            //         rateInterval: "Quarterly",
            //         value: "5.00"
            //     },
            //     startedAt: "October 2, 2024",
            //     endsAt: "August 2, 2025",
            //     installments: [
            //         {
            //             installmentNumber: 1,
            //             dueAt: "January 2, 2025",
            //             installmentAmount: "787.50",
            //             remainingAmount: "787.50",
            //             status: "overdue"
            //         },
            //         {
            //             installmentNumber: 2,
            //             dueAt: "April 2, 2025",
            //             installmentAmount: "787.50",
            //             remainingAmount: "787.50",
            //             status: "pending"
            //         },
            //         {
            //             installmentNumber: 3,
            //             dueAt: "July 2, 2025",
            //             installmentAmount: "787.50",
            //             remainingAmount: "787.50",
            //             status: "paid"
            //         },
            //         {
            //             installmentNumber: 4,
            //             dueAt: "August 2, 2025",
            //             installmentAmount: "787.50",
            //             remainingAmount: "787.50",
            //             status: "paid"
            //         }
            //     ]
            // }

            sideBarsContext.issuedLoanViewSideBar.setViewedIssuedLoanDetails(loan);

            pagesContext.offersMadePage.refreshOffersMade();

            // ayg kalimot og refresh sa issued loans list sa issued loans page
            setTimeout(() => {
                closeSideBar();


                setTimeout(() => {
                    sideBarsContext.loanOfferMadeViewSideBar.setViewedLoanOfferMadeId(null);
                    sideBarsContext.loanOfferMadeViewSideBar.setViewedLoanOfferMadeDetails(null);
                    sideBarsContext.loanOfferMadeViewSideBar.setViewedOfferRequestId(null);

                    openIssuedLoanViewSideBar();

                    messageOverlayContext.setTimeVisible(6000);
                    messageOverlayContext.setMessage("Request accepted. You now have a new active loan.");
                    messageOverlayContext.setIsOpen(true);
                }, 300);
            }, 3000)
        } catch (err) {
            console.log(err);
        }
    }

    async function handleOnClickDeclineRequest() {
        setIsSubmittingDeny(true);

        try {
            await declineRequest(sideBarsContext.loanOfferMadeViewSideBar.viewedOfferRequestId);

            sideBarsContext.loanOfferMadeViewSideBar.setViewedLoanOfferMadeDetails(null);
            
            pagesContext.offersMadePage.refreshOffersMade();
            
            currentView.setCurrent("offer_requests");
            sideBarsContext.loanOfferMadeViewSideBar.setViewedOfferRequestId(null);
            messageOverlayContext.setTimeVisible(2000);
            messageOverlayContext.setMessage("Request declined.");
            messageOverlayContext.setIsOpen(true);

        } catch (err) {
            console.log(err);
        } finally {
            setIsSubmittingDeny(false);
        }
    }

    return (
        <OfferRequestDetailsView 
            isActive={sideBarsContext.loanOfferMadeViewSideBar.isActive}
            detailsToDisplay={detailsToDisplay}
            onClickBack={() => {
                currentView.setCurrent("offer_requests");
                sideBarsContext.loanOfferMadeViewSideBar.setViewedOfferRequestId(null);
            }}
            onClickDeny={handleOnClickDeclineRequest}
            onClickAccept={handleOnClickAcceptRequest}
            isSubmittingDeny={isSubmittingDeny}
            isSubmittingAccept={isSubmittingAccept}
        />
    );
}