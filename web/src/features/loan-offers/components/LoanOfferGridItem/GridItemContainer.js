import GridItemView from "./GridItemView";
import { formatInterestRate, formatLoanAmount } from "../../../../shared/utils/FormatterFunctions";
import { useEffect } from "react";

export default function GridItemContainer({
    onClick,
    data,
    key,
    isLoading
}) {
    
    if (isLoading || !data) {
        return <GridItemView isLoading={true} />;
    }

    const formattedLoanAmount = formatLoanAmount(data.loanAmount);

    const owner = {
        name: `${data.owner.firstname} ${data.owner.lastname}`,
        photoUrl: data.owner.photoUrl
    };

    const formattedInterestRates = data.interestRates.map(ir => ({
        rateInterval: ir.rateInterval.toLowerCase(),
        rate: formatInterestRate(ir.value)
    }));

    return (
        <GridItemView
            isLoading={false}
            loanTerm={data.loanTerm}
            loanAmount={formattedLoanAmount}
            owner={owner}
            interestRates={formattedInterestRates}
            onClick={onClick}
        />
    );
}