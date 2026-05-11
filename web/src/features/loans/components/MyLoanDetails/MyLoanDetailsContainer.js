import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../../../security/AuthContext";
import { SideBarViewsContext } from "../../../../shared/context/SideBarViewsContext";
import { formatBigDecimal, formatInterestRate, formatLoanAmount } from "../../../../shared/utils/FormatterFunctions";
import MyLoanDetailsView from "./MyLoanDetailsView";
import { fetchLoan } from "../../api/LoansService";


export default function MyLoanDetailsContainer({
    onClickExit,
    onClickPayInstallment
}) {

    const {wallet} = useContext(AuthContext);
    const sideBarsContext = useContext(SideBarViewsContext);

    const [isLoading, setIsLoading] = useState(false);
    const [detailsToDisplay, setDetailsToDisplay] = useState(null);

    useEffect(() => {
            if (sideBarsContext.myLoanViewSideBar.viewedMyLoanDetails) return;
    
            async function fetchLoanDetails() {
                try {
                    const res = await fetchLoan(sideBarsContext.myLoanViewSideBar.viewedMyLoanId);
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
                    // };
    
                    console.log(loan);
    
                    sideBarsContext.myLoanViewSideBar.setCurrentInstallmentDetails(loan.installments[0]);
                    sideBarsContext.myLoanViewSideBar.setViewedMyLoanDetails(loan);
                } catch (err) {
                    console.log(err);
                }
            }
            
            fetchLoanDetails();
        }, []);

    useEffect(() => {
        if (!sideBarsContext.myLoanViewSideBar.viewedMyLoanDetails) return;

        const loanData = sideBarsContext.myLoanViewSideBar.viewedMyLoanDetails;

        // fallback data if d ko mag run sa backend
        const walletData = wallet ? wallet : {
            currency: "PHP"
        };

        const formattedLoanDetails = formatLoanDetails(loanData, walletData);

        setDetailsToDisplay(formattedLoanDetails);
    }, [sideBarsContext.myLoanViewSideBar.viewedMyLoanDetails]);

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
        <MyLoanDetailsView 
            detailsToDisplay={detailsToDisplay}
            isActive={sideBarsContext.myLoanViewSideBar.isActive}
            isLoading={isLoading}
            onClickExit={onClickExit}
            onClickPayInstallment={onClickPayInstallment}
        />
    );
}