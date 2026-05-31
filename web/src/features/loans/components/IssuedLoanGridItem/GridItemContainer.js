import { formatLoanAmount } from "../../../../shared/utils/FormatterFunctions";
import GridItemView from "./GridItemView"

export default function GridItemContainer({
    onClick,
    data={
        loanAmount: "50000.00",
        loanTerm: 6,
        unpaidInstallmentsCount: 9,
        borrower: {
            firstname: "Roselle Shayna",
            lastname: "Tabada"
        },
        currentInstallmentDueAt: "December 24, 2026"
    },
    key,
    isLoading
}) {

    if (isLoading || !data) {
        return <GridItemView isLoading={true} />
    }

    const detailsToDisplay = formatData(data);

    function formatData(data) {
        return {
            loanAmount: `${formatLoanAmount(data.loanAmount)}`,
            loanTerm: `${data.loanTerm} months`,
            unpaidInstallmentsCount: `${data.unpaidInstallmentsCount} pending installments`,
            borrower: {
                name: `${data.borrower.firstname} ${data.borrower.lastname}`,
                photoUrl: data.borrower.photoUrl
            },
            currentInstallmentDueAt: data.currentInstallmentDueAt
        };
    }
    
    return (
        <GridItemView
            onClick={onClick}
            isLoading={isLoading}
            detailsToDisplay={detailsToDisplay}    
        />
    );
}