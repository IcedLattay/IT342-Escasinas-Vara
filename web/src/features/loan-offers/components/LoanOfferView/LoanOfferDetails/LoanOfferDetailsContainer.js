import { useContext, useEffect, useState } from "react";
import LoanOfferDetailsView from "./LoanOfferDetailsView";
import { LoanOfferSideBarsContext } from "../../LoanOfferSideBarsContext";
import { AuthContext } from "../../../../../security/AuthContext";
import { fetchLoanOfferDetails } from "../../../api/LoanOffersService";
import { formatBigDecimal, formatInterestRate, formatLoanAmount } from "../../../../../shared/utils/FormatterFunctions";

export default function LoanOfferDetailsContainer({
    onClickExit,
    isActive
}) {

    const { viewedLoanOfferId } = useContext(LoanOfferSideBarsContext);
    const { wallet } = useContext(AuthContext)

    const [loanOfferDetails, setLoanOfferDetails] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    
    useEffect(() => {
        setIsLoading(true);

        async function fetchLoanOfferDetailsOnMount( id ) {
            try {
                const res = await fetchLoanOfferDetails(id);
                const data = res.data.data.loanOffer;

                const formattedLoanOfferDetails = formattedFetchLoanOfferDetails(data);

                setLoanOfferDetails(formattedLoanOfferDetails);
            } catch (err) {
                console.error("Error fetching loan offer details:", err);
            } finally {
                setIsLoading(false);
            }
        }

        function formattedFetchLoanOfferDetails(data) {

            const installmentPlans = []

            for (const interestRate of data.interestRates) {
                installmentPlans.push({
                    installmentRateAndInterval: `${interestRate.rateInterval} ${formatInterestRate(interestRate.value)}%`,
                    paymentDetails: `${wallet?.currency} ${formatBigDecimal(interestRate.installmentAmount)} x ${interestRate.installmentsCount}`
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

        fetchLoanOfferDetailsOnMount( viewedLoanOfferId.value );
    }, []);

    return (
        <LoanOfferDetailsView 
            onClickExit={onClickExit}
            loanOfferDetails={loanOfferDetails}
            isLoading={isLoading}
            isActive={isActive}
        />
    );
}