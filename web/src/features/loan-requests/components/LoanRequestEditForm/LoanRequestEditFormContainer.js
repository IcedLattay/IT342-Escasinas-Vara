import { useContext, useEffect, useState } from "react";
import { SideBarViewsContext } from "../../../../shared/context/SideBarViewsContext";
import LoanRequestEditFormView from "./LoanRequestEditFormView";
import { AuthContext } from "../../../../security/AuthContext";
import { formatBigDecimal, formatInterestRate, formatLoanAmount } from "../../../../shared/utils/FormatterFunctions";
import { MessageOverlayContext } from "../../../../shared/context/MessageOverlayContext";
import { updateRequestDetails } from "../../api/LoanRequestsService";


export default function LoanRequestEditFormContainer({
    installmentPlan,
    reason,
    onClickBack
}) {

    const sideBarsContext = useContext(SideBarViewsContext);
    const messageOverlayContext = useContext(MessageOverlayContext);
    const { wallet } = useContext(AuthContext);
    
    const [detailsToDisplay, setDetailsToDisplay] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitButtonEnabled, setSubmitButtonEnabled] = useState(false);



    // useEffects

    useEffect(() => {
        if (!sideBarsContext.loanRequestViewSideBar.viewedLoanRequestDetails) return;

        const loanRequestData = sideBarsContext.loanRequestViewSideBar.viewedLoanRequestDetails;
        
        // fallback data if backend is not runinngg
        const walletData = wallet ? wallet : {
            currency: "PHP"
        }

        reason.setData(loanRequestData.reason);

        const formattedLoanRequestDetails = formatLoanRequestDetails(loanRequestData, walletData);

        setDetailsToDisplay(formattedLoanRequestDetails);
    }, [sideBarsContext.loanRequestViewSideBar.viewedLoanRequestDetails])

    // triggers if detailsToDisplay is updated para iset dayon ang installment plan
    useEffect(() => {
        if (!detailsToDisplay) return;

        const selectedInstallmentPlan = detailsToDisplay.installmentPlans.find(plan => plan.id === sideBarsContext.loanRequestViewSideBar.viewedLoanRequestDetails.installmentPlanId);

        installmentPlan.setData(selectedInstallmentPlan);
    }, [detailsToDisplay]);

    useEffect(() => {

        if (installmentPlan.data.id === sideBarsContext.loanRequestViewSideBar.viewedLoanRequestDetails.installmentPlanId &&
            reason.data === sideBarsContext.loanRequestViewSideBar.viewedLoanRequestDetails.reason
        ) {
            setSubmitButtonEnabled(false);

            return;
        }

        setSubmitButtonEnabled(true);
    }, [installmentPlan.data, reason.data]);
    



    function formatLoanRequestDetails(loanRequestData, walletData) {
    
        const installmentPlans = [];

        for (const installmentPlan of loanRequestData.installmentPlans) {
            installmentPlans.push({
                id: installmentPlan.id,
                installmentRateAndInterval: `${installmentPlan.rateInterval} · ${formatInterestRate(installmentPlan.value)}%`,
                paymentDetails: `${walletData.currency} ${formatBigDecimal(installmentPlan.installmentAmount)} x ${installmentPlan.installmentsCount}`,
                maturityValue: `${walletData.currency} ${formatBigDecimal(installmentPlan.maturityValue)}`
            });
        }

        return {
            owner: {
                name: `${loanRequestData.offerOwner.firstname} ${loanRequestData.offerOwner.lastname}`,
                photoURL: "https://i.pinimg.com/736x/a4/2a/57/a42a571ae6268294ff6931e6b41d06cf.jpg"
            },
            header: `${formatLoanAmount(loanRequestData.loanAmount)} for ${loanRequestData.loanTerm} months`,
            loanAmount: `${walletData.currency} ${formatBigDecimal(loanRequestData.loanAmount)}`,
            loanTerm: `${loanRequestData.loanTerm} months`,
            installmentPlans: installmentPlans
        };
    }
    
    async function handleOnClickSubmitChanges() {
        setIsSubmitting(true);

        const requestFormData = {
            loanRequestId: sideBarsContext.loanRequestViewSideBar.viewedLoanRequestId,
            interestRateId: installmentPlan.data.id,
            reason: reason.data
        }

        try {
            const res = await updateRequestDetails(requestFormData);
            const loanRequest = res.data.data.loanRequest;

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

            setTimeout(() => {
                messageOverlayContext.setTimeVisible(2000);
                messageOverlayContext.setMessage("Request updated.");
                messageOverlayContext.setIsOpen(true);

                onClickBack();
            }, 3000)
        } catch (err) {

        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <LoanRequestEditFormView 
            isActive={sideBarsContext.loanRequestViewSideBar.isActive}
            detailsToDisplay={detailsToDisplay}
            installmentPlan={installmentPlan}
            reason={reason}
            onClickBack={onClickBack}
            onClickSubmit={handleOnClickSubmitChanges}
            isSubmitting={isSubmitting}
            submitButtonEnabled={submitButtonEnabled}
        />
    );
}