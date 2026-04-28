import GridItemView from "./GridItemView";

export default function GridItemContainer({
    key,
    loanTerm,
    loanAmount,
    requestsCount
}) {

    const formattedLoanAmount = formatLoanAmount(loanAmount);

    function formatLoanAmount(amount) {
        const value = Number(amount);

        if (value >= 1000000) {
            return `${parseFloat((value / 1000000).toFixed(1))}m`;
        }

        if (value >= 1000) {
            return `${parseFloat((value / 1000).toFixed(1))}k`;
        }

        return value.toFixed(0);
    }

    return (
        <GridItemView
            key={key}
            loanTerm={loanTerm}
            loanAmount={formattedLoanAmount}
            requestsCount={requestsCount}
        />
    );
}