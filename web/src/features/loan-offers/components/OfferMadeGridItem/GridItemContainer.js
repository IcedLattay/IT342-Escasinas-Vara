import GridItemView from "./GridItemView";
import { formatLoanAmount } from "../../../../shared/utils/FormatterFunctions";

export default function GridItemContainer({
    key,
    loanTerm,
    loanAmount,
    requestsCount
}) {

    const formattedLoanAmount = formatLoanAmount(loanAmount);

    return (
        <GridItemView
            key={key}
            loanTerm={loanTerm}
            loanAmount={formattedLoanAmount}
            requestsCount={requestsCount}
        />
    );
}