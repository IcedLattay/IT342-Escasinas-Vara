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

        const formattedLoanOfferDetails = formattedFetchLoanOfferDetails(loanOfferDetails.data);

        if (!installmentPlan.data) {
            installmentPlan.setData(formattedLoanOfferDetails.installmentPlans[0]);
        }

        setFormattedLoanOfferDetailsToDisplay(formattedLoanOfferDetails);
    }, [loanOfferDetails.data])
    
    function formattedFetchLoanOfferDetails(data) {
    
        const installmentPlans = []

        for (const interestRate of data.interestRates) {
            installmentPlans.push({
                id: interestRate.id,
                installmentRateAndInterval: `${interestRate.rateInterval} · ${formatInterestRate(interestRate.value)}%`,
                paymentDetails: `${wallet?.currency} ${formatBigDecimal(interestRate.installmentAmount)} x ${interestRate.installmentsCount}`,
                maturityValue: `${wallet?.currency} ${formatBigDecimal(interestRate.maturityValue)}`
            });
        }

        return {
            owner: {
                name: `${data.owner.firstname} ${data.owner.lastname}`,
                photoURL: "https://i.pinimg.com/736x/a4/2a/57/a42a571ae6268294ff6931e6b41d06cf.jpg"
            },
            header: `${formatLoanAmount(data.loanAmount)} for ${data.loanTerm} months`,
            loanAmount: `${wallet?.currency} ${formatBigDecimal(data.loanAmount)}`,
            loanTerm: `${data.loanTerm} months`,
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