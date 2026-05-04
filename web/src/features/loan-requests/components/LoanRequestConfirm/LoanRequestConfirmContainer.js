import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../../../security/AuthContext";
import LoanRequestConfirmView from "./LoanRequestConfirmView";
import { formatBigDecimal } from "../../../../shared/utils/FormatterFunctions";

export default function LoanRequestConfirmContainer({
    loanOfferDetails,
    installmentPlan,
    reason,
    onClickBack,
    isActive
}) {

    const { wallet, user } = useContext(AuthContext);

    const [formattedLoanRequestDetailsToDisplay, setFormattedRequestDetailsToDisplay] = useState(null);
    const [isSubmitting, setIsSubmitting] = useState(false);

    useEffect(() => {
        if (!loanOfferDetails.data) return;

        const formInputData = {
            installmentPlan: installmentPlan.data,
            reason: reason.data
        }

        // fallback data if d ko mag run sa backend
        const walletData = wallet ? wallet : {
            currency: "PHP"
        };
        const userData = user ? user : {
            firstname: "Kitty",
            lastname: "Chicha"
        }

        const formattedLoanRequestDetails = formattedFetchLoanRequestDetails(loanOfferDetails.data, userData, walletData, formInputData);

        setFormattedRequestDetailsToDisplay(formattedLoanRequestDetails);
    }, [loanOfferDetails.data])

    function formattedFetchLoanRequestDetails(loanOfferData, userData, walletData, formInputData) {

        return {
            requestOwner: {
                name: `${userData.firstname} ${userData.lastname}`,
                photoURL: "https://i.pinimg.com/1200x/a5/79/e2/a579e2197b5d18b07800d8cfb0163c8f.jpg"
            },
            offerOwner: {
                name: `${loanOfferData.owner.firstname} ${loanOfferData.owner.lastname}`,
                photoURL: "https://i.pinimg.com/736x/a4/2a/57/a42a571ae6268294ff6931e6b41d06cf.jpg"
            },
            loanAmount: `${walletData.currency} ${formatBigDecimal(loanOfferData.loanAmount)}`,
            loanTerm: `${loanOfferData.loanTerm} months`,
            installmentPlan: formInputData.installmentPlan,
            reason: formInputData.reason
        };
    }

    async function handleOnClickConfirmRequest() {

    }

    return (
        <LoanRequestConfirmView
            isActive={isActive}
            detailsToDisplay={formattedLoanRequestDetailsToDisplay}
            onClickBack={onClickBack}
            isSubmitting={isSubmitting}
        />
    );    
}