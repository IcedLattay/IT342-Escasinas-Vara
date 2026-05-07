import GridItemView from "./GridItemView";
import { formatLoanAmount } from "../../../../shared/utils/FormatterFunctions";

export default function GridItemContainer({
    data,
    key,
    isLoading,
    onClick
}) {

    if (isLoading || !data) {
        return <GridItemView isLoading={true} />
    }

    const formattedLoanAmount = formatLoanAmount(data.loanAmount);

    return (
        <GridItemView
            isLoading={false}
            onClick={onClick}
            key={key}
            loanTerm={data.loanTerm}
            loanAmount={formattedLoanAmount}
            requestsCount={data.requestsCount}
        />
    );
}