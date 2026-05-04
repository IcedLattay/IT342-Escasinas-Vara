import { useContext, useEffect, useState } from "react";
import { formatBigDecimal, formatInterestRate, formatLoanAmount } from "../../../../shared/utils/FormatterFunctions";
import LoanRequestFormView from "./LoanRequestFormView";
import { AuthContext } from "../../../../security/AuthContext";


export default function LoanRequestFormContainer({
    loanOfferDetails,
    installmentPlan, 
    reason,
    onClickBack,
    isActive,
    currentView
}) {

    const { wallet } = useContext(AuthContext);

    const [formattedLoanOfferDetailsToDisplay, setFormattedLoanOfferDetailsToDisplay] = useState(null);

    useEffect(() => {
        if (!loanOfferDetails.data) return;

        // fallback data if backend is not runinngg
        const walletData = wallet ? wallet : {
            currency: "PHP"
        }

        const formattedLoanOfferDetails = formattedFetchLoanOfferDetails(loanOfferDetails.data, walletData);

        if (!installmentPlan.data) {
            installmentPlan.setData(formattedLoanOfferDetails.installmentPlans[0]);
        }

        setFormattedLoanOfferDetailsToDisplay(formattedLoanOfferDetails);
    }, [loanOfferDetails.data])
    
    function formattedFetchLoanOfferDetails(loanOfferData, walletData) {
    
        const installmentPlans = []

        for (const interestRate of loanOfferData.interestRates) {
            installmentPlans.push({
                id: interestRate.id,
                installmentRateAndInterval: `${interestRate.rateInterval} · ${formatInterestRate(interestRate.value)}%`,
                paymentDetails: `${walletData.currency} ${formatBigDecimal(interestRate.installmentAmount)} x ${interestRate.installmentsCount}`,
                maturityValue: `${walletData.currency} ${formatBigDecimal(interestRate.maturityValue)}`
            });
        }

        return {
            owner: {
                name: `${loanOfferData.owner.firstname} ${loanOfferData.owner.lastname}`,
                photoURL: "https://i.pinimg.com/736x/a4/2a/57/a42a571ae6268294ff6931e6b41d06cf.jpg"
            },
            header: `${formatLoanAmount(loanOfferData.loanAmount)} for ${loanOfferData.loanTerm} months`,
            loanAmount: `${walletData.currency} ${formatBigDecimal(loanOfferData.loanAmount)}`,
            loanTerm: `${loanOfferData.loanTerm} months`,
            installmentPlans: installmentPlans
        };
    }

    return (
        <LoanRequestFormView
            isActive={isActive}
            installmentPlan={installmentPlan}
            reason={reason}
            detailsToDisplay={formattedLoanOfferDetailsToDisplay}
            onClickBack={onClickBack}
            currentView={currentView}
        />
    );
}