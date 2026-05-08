import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../../../security/AuthContext";
import { SideBarViewsContext } from "../../../../shared/context/SideBarViewsContext";
import { formatBigDecimal, formatInterestRate, formatLoanAmount } from "../../../../shared/utils/FormatterFunctions";
import IssuedLoanDetailsView from "./IssuedLoanDetailsView";


export default function IssuedLoanDetailsContainer({
    onClickExit
}) {

    const {wallet} = useContext(AuthContext);
    const sideBarsContext = useContext(SideBarViewsContext);
    
    const [isLoading, setIsLoading] = useState(false);
    const [detailsToDisplay, setDetailsToDisplay] = useState(null);

    useEffect(() => {
        if (sideBarsContext.issuedLoanViewSideBar.viewedIssuedLoanDetails) return;

    }, []);

    useEffect(() => {
        if (!sideBarsContext.issuedLoanViewSideBar.viewedIssuedLoanDetails) return;

        const loanData = sideBarsContext.issuedLoanViewSideBar.viewedIssuedLoanDetails;

        // fallback data if d ko mag run sa backend
        const walletData = wallet ? wallet : {
            currency: "PHP"
        };

        const formattedLoanDetails = formatLoanDetails(loanData, walletData);

        setDetailsToDisplay(formattedLoanDetails);
    }, [sideBarsContext.issuedLoanViewSideBar.viewedIssuedLoanDetails]);

    function formatLoanDetails(loanData, walletData) {

        const installments = [];


        for (const installment of loanData.installments) {

            const full = parseFloat(installment.installmentAmount);
            const remaining = parseFloat(installment.remainingAmount);

            const paid = full - remaining;

            const percent = (paid / full) * 100;

            installments.push({
                installmentNumber: installment.installmentNumber,
                dueAt: `${installment.dueAt}`,
                status: `${installment.status}`,
                installmentAmount: `${walletData.currency} ${formatBigDecimal(installment.installmentAmount)}`,
                remainingAmount: `${walletData.currency} ${formatBigDecimal(installment.remainingAmount)}`,
                percent: percent
            });
        }
        return {
            header: `${formatLoanAmount(loanData.loanAmount)} for ${loanData.loanTerm} months`,
            loanAmount: `${walletData.currency} ${formatBigDecimal(loanData.loanAmount)}`,
            loanTerm: `${loanData.loanTerm} months`,
            installmentRateAndInterval: `${loanData.installmentPlan.rateInterval} · ${formatInterestRate(loanData.installmentPlan.value)}%`,
            startedAt: `${loanData.startedAt}`,
            endsAt: `${loanData.endsAt}`,
            installments: installments
        };
    }

    return (
        <IssuedLoanDetailsView 
            detailsToDisplay={detailsToDisplay}
            isActive={sideBarsContext.issuedLoanViewSideBar.isActive}
            isLoading={isLoading}
            onClickExit={onClickExit}
        />
    );
} 