import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../../../security/AuthContext";
import LoanRequestConfirmView from "./LoanRequestConfirmView";
import { formatBigDecimal } from "../../../../shared/utils/FormatterFunctions";
import { request } from "../../api/LoanRequestsService";
import { MessageOverlayContext } from "../../../../shared/context/MessageOverlayContext";
import { SideBarViewsContext } from "../../../../shared/context/SideBarViewsContext";
import { PagesContext } from "../../../../shared/context/PagesContext";

export default function LoanRequestConfirmContainer({
    loanOfferDetails,
    installmentPlan,
    reason,
    onClickBack,
    isActive,
    currentViewedLoanOfferId,
    setCurrentViewedLoanRequestDetails,
    closeSideBar,
    openRequestViewSideBar
}) {

    const { wallet, user } = useContext(AuthContext);
    const messageOverlayContext = useContext(MessageOverlayContext);
    const sideBarsContext = useContext(SideBarViewsContext);
    const pagesContext = useContext(PagesContext);

    const [formattedLoanRequestDetailsToDisplay, setFormattedRequestDetailsToDisplay] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (!loanOfferDetails.data) return;

        const formInputData = {
            installmentPlan: installmentPlan.data,
            reason: reason.data
        }

        // fallback data if d ko mag run sa backend
        const walletData = wallet ? wallet : {
            currency: "PHP"
        };
        const userData = user ? user : {
            firstname: "Kitty",
            lastname: "Chicha"
        }

        const formattedLoanRequestDetails = formattedFetchLoanRequestDetails(loanOfferDetails.data, userData, walletData, formInputData);

        setFormattedRequestDetailsToDisplay(formattedLoanRequestDetails);
    }, [loanOfferDetails.data])

    function formattedFetchLoanRequestDetails(loanOfferData, userData, walletData, formInputData) {

        return {
            requestOwner: {
                name: `${userData.firstname} ${userData.lastname}`,
                photoURL: "https://i.pinimg.com/1200x/a5/79/e2/a579e2197b5d18b07800d8cfb0163c8f.jpg"
            },
            offerOwner: {
                name: `${loanOfferData.owner.firstname} ${loanOfferData.owner.lastname}`,
                photoURL: "https://i.pinimg.com/736x/a4/2a/57/a42a571ae6268294ff6931e6b41d06cf.jpg"
            },
            loanAmount: `${walletData.currency} ${formatBigDecimal(loanOfferData.loanAmount)}`,
            loanTerm: `${loanOfferData.loanTerm} months`,
            installmentPlan: formInputData.installmentPlan,
            reason: formInputData.reason
        };
    }

    async function handleOnClickConfirmRequest() {

        setIsSubmitting(true);

        const requestFormData = {
            loanOfferId: currentViewedLoanOfferId,
            interestRateId: installmentPlan.data.id,
            reason: reason.data
        };

        try {
            const res = await request(requestFormData);
            const loanRequest = res.data.data.loanRequest;

            pagesContext.homePage.refreshLoanOffers();

            // fallback / mock data if w/o backend
            const sampleLoanRequest = {
                offerOwner: {
                    lastname: "Vuelo",
                    firstname: "Tu"
                },
                requestOwner: {
                    lastname: "Walker",
                    firstname: "Linda"
                },
                installmentPlanId: installmentPlan.data.id,
                installmentPlans: [
                    {
                        id: 5,
                        maturityValue: "20200.00000000",
                        rateInterval: "Monthly",
                        installmentsCount: 4,
                        value: "1.00",
                        installmentAmount: "5050.00000000"
                    },
                    {
                        id: 6,
                        maturityValue: "25060.00000000",
                        rateInterval: "Quarterly",
                        installmentsCount: 2,
                        value: "3.00",
                        installmentAmount: "10049.50000000"
                    },
                    {
                        id: 7,
                        maturityValue: "30789.00000000",
                        rateInterval: "Annual",
                        installmentsCount: 1,
                        value: "5.00",
                        installmentAmount: "7623.000"
                    }
                ],
                status: "pending",
                loanAmount: "20000.00",
                loanTerm: 4,
                reason: reason.data
            };

            sideBarsContext.loanRequestViewSideBar.setViewedLoanRequestDetails(loanRequest);
            sideBarsContext.loanRequestViewSideBar.setViewedLoanRequestId(loanRequest.id);

            setTimeout(() => {
                closeSideBar();
            
                setTimeout(() => {
                    openRequestViewSideBar();
                    messageOverlayContext.setTimeVisible(2000);
                    messageOverlayContext.setMessage("Request sent.");
                    messageOverlayContext.setIsOpen(true);
                }, 300);
            }, 5000);

        } catch (err) {
    
        } finally {
            setIsSubmitting(false);
        }

        console.log("request form data:", requestFormData);
    }

    return (
        <LoanRequestConfirmView
            isActive={isActive}
            detailsToDisplay={formattedLoanRequestDetailsToDisplay}
            onClickBack={onClickBack}
            isSubmitting={isSubmitting}
            onClickConfirm={handleOnClickConfirmRequest}
        />
    );    
}