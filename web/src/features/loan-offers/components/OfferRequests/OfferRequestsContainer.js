import { useContext, useEffect, useState } from "react";
import OfferRequestsView from "./OfferRequestsView";
import { AuthContext } from "../../../../security/AuthContext";
import { SideBarViewsContext } from "../../../../shared/context/SideBarViewsContext";
import { formatBigDecimal, formatInterestRate, formatLoanAmount } from "../../../../shared/utils/FormatterFunctions";
import { fetchOfferMadeAndItsRequests } from "../../api/LoanOffersService";


export default function OfferRequestsContainer({
    currentView
}) {

    const { wallet } = useContext(AuthContext);
    const sideBarsContext = useContext(SideBarViewsContext);

    const [detailsToDisplay, setDetailsToDisplay] = useState(null);

    useEffect(() => {
        if (sideBarsContext.loanOfferMadeViewSideBar.viewedLoanOfferMadeDetails) return;

        async function fetchOfferAndRequestsDetails() {
            try {
                const res = await fetchOfferMadeAndItsRequests(sideBarsContext.loanOfferMadeViewSideBar.viewedLoanOfferMadeId);
                const offerMade = res.data.data.loanOffer;

                // const offerMade = {
                //     id: 1,
                //     loanAmount: "20000.00",
                //     loanTerm: 10,
                //     installmentPlans: [
                //         {
                //             id: 1,
                //             rateInterval: "Monthly",
                //             value: "5.00",
                //             installmentAmount: "1575.00",
                //             installmentCount: 10,
                //             maturityValue: "3150.00"
                //         },
                //         {
                //             id: 2,
                //             rateInterval: "Quarterly",
                //             value: "6.00",
                //             installmentAmount: "1795.10",
                //             installmentCount: 3,
                //             maturityValue: "3150.00"
                //         }
                //     ],
                //     requests: [
                //         {
                //             id: 1,
                //             owner: {
                //                 firstname: "Luke",
                //                 lastname: "Bustante"
                //             },
                //             installmentPlanId: 1,
                //             reason: "womp wompp"
                //         },
                //         {
                //             id: 2,
                //             owner: {
                //                 firstname: "Kiro",
                //                 lastname: "Bites"
                //             },
                //             installmentPlanId: 2,
                //             reason: "yumyum"
                //         },
                //         {
                //             id: 3,
                //             owner: {
                //                 firstname: "Hunter",
                //                 lastname: "Schaffer"
                //             },
                //             installmentPlanId: 2,
                //             reason: "she is so pretty like ugh"
                //         },
                //         {
                //             id: 4,
                //             owner: {
                //                 firstname: "Beyonce",
                //                 lastname: "Knowles"
                //             },
                //             installmentPlanId: 1,
                //             reason: "MOther of the house"
                //         }
                //     ]
                // };
                console.log(offerMade);

                sideBarsContext.loanOfferMadeViewSideBar.setViewedLoanOfferMadeDetails(offerMade);
            } catch (err) {
                console.log(err);
            }
        }

        fetchOfferAndRequestsDetails();
    }, []);

    useEffect(() => {
        if (!sideBarsContext.loanOfferMadeViewSideBar.viewedLoanOfferMadeDetails) return;

        const loanOfferAndRequestsData = sideBarsContext.loanOfferMadeViewSideBar.viewedLoanOfferMadeDetails;

        // fallback data if d ko mag run sa backend
        const walletData = wallet ? wallet : {
            currency: "PHP"
        };

        const formattedOfferAndRequestsDetails = formatOfferAndRequestsDetails(loanOfferAndRequestsData, walletData);

        setDetailsToDisplay(formattedOfferAndRequestsDetails);
    }, [sideBarsContext.loanOfferMadeViewSideBar.viewedLoanOfferMadeDetails]);

    function formatOfferAndRequestsDetails(loanOfferAndRequestsData, walletData) {

        const installmentPlans = [];
        const requests = [];

        for (const installmentPlan of loanOfferAndRequestsData.installmentPlans) {
            installmentPlans.push({
                id: installmentPlan.id,
                installmentRateAndInterval: `${installmentPlan.rateInterval} · ${formatInterestRate(installmentPlan.value)}%`,
                paymentDetails: `${walletData.currency} ${formatBigDecimal(installmentPlan.installmentAmount)} x ${installmentPlan.installmentCount}`,
                maturityValue: `${walletData.currency} ${formatBigDecimal(installmentPlan.maturityValue)}`
            });
        }

        for (const request of loanOfferAndRequestsData.requests) {
            requests.push({
                id: request.id,
                owner: {
                    name: `${request.owner.firstname} ${request.owner.lastname}`,
                    photoURL: "https://i.pinimg.com/736x/a4/2a/57/a42a571ae6268294ff6931e6b41d06cf.jpg"
                },
                installmentPlanId: request.installmentPlanId,
                reason: request.reason
            });
        }

        return {
            header: `${formatLoanAmount(loanOfferAndRequestsData.loanAmount)} for ${loanOfferAndRequestsData.loanTerm} months`,
            installmentPlans: installmentPlans,
            requests: requests
        }
    }

    return (
        <OfferRequestsView 
            onClickExit={() => {
                sideBarsContext.loanOfferMadeViewSideBar.setIsActive(false);

                setTimeout(() => {
                    sideBarsContext.loanOfferMadeViewSideBar.setIsOpen(false);
                    sideBarsContext.loanOfferMadeViewSideBar.setViewedLoanOfferMadeId(null);
                    sideBarsContext.loanOfferMadeViewSideBar.setViewedOfferRequestId(null);
                    sideBarsContext.loanOfferMadeViewSideBar.setViewedLoanOfferMadeDetails(null);
                }, 300);
            }}
            detailsToDisplay={detailsToDisplay}
            isActive={sideBarsContext.loanOfferMadeViewSideBar.isActive}
            currentView={currentView}
            sideBarsContext={sideBarsContext}
        />
    );
}