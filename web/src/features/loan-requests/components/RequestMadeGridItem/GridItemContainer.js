import { formatLoanAmount } from "../../../../shared/utils/FormatterFunctions";
import GridItemView from "./GridItemView";


export default function GridItemContainer({
    onClick,
    key,
    data,
    isLoading
}) {

    if (isLoading || !data) {
        return <GridItemView isLoading={true} />;
    }

    const formattedLoanAmount = formatLoanAmount(data.loanAmount);

    return (
        <GridItemView
            key={key}
            isLoading={false}
            loanAmount={formattedLoanAmount}
            loanTerm={data.loanTerm}
            onClick={onClick}
        />
    );
}