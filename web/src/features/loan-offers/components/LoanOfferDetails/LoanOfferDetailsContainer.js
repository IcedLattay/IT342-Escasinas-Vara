import { useContext, useEffect, useState } from "react";
import LoanOfferDetailsView from "./LoanOfferDetailsView";
import { SideBarViewsContext } from "../../../../shared/context/SideBarViewsContext";
import { AuthContext } from "../../../../security/AuthContext";
import { fetchLoanOfferDetails } from "../../api/LoanOffersService";
import { formatBigDecimal, formatInterestRate, formatLoanAmount } from "../../../../shared/utils/FormatterFunctions";
import { useNavigate } from "react-router-dom";
import { createConversation } from "../../../messages/api/MessagesService";
import { MessagesContext } from "../../../../shared/context/MessagesContext";

export default function LoanOfferDetailsContainer({
    loanOfferDetails,
    onClickExit,
    isActive,
    currentView
}) {
    const { startConversation } = useContext(MessagesContext);

    const navigate = useNavigate();
    const { loanOfferViewSideBar } = useContext(SideBarViewsContext);
    const { wallet } = useContext(AuthContext)

    const [isLoading, setIsLoading] = useState(false);
    const [formattedLoanOfferDetailsToDisplay, setFormattedLoanOfferDetailsToDisplay] = useState(null);
    
    useEffect(() => {

        async function fetchLoanOfferDetailsOnMount( id ) {
            try {
                const res = await fetchLoanOfferDetails(id);
                const data = res.data.data.loanOffer;

                loanOfferDetails.setData(data);

            } catch (err) {
                console.error("Error fetching loan offer details:", err);

                // this is just if i dont want to run the backend server
                const fallbackData = {
                    loanTerm: 4,
                    loanAmount: "20000.00",
                    interestRates: [
                        {
                            id: 5,
                            maturityValue: "20200.00000000",
                            rateInterval: "Monthly",
                            installmentsCount: 4,
                            value: "1.00",
                            installmentAmount: "5050.00000000"
                        },
                        {
                            id: 6,
                            maturityValue: "25060.00000000",
                            rateInterval: "Quarterly",
                            installmentsCount: 2,
                            value: "3.00",
                            installmentAmount: "10049.50000000"
                        },
                        {
                            id: 7,
                            maturityValue: "30789.00000000",
                            rateInterval: "Annual",
                            installmentsCount: 1,
                            value: "5.00",
                            installmentAmount: "7623.000"
                        }
                    ],
                    owner: {
                        firstname: "Tu",
                        lastname: "Vuelo"
                    }
                };
    
                loanOfferDetails.setData(fallbackData);
            } finally {
                setIsLoading(false);
            }
        }
        
        if (!loanOfferDetails.data) {
            setIsLoading(true);
            fetchLoanOfferDetailsOnMount( loanOfferViewSideBar.viewedLoanOfferId );
        }

    }, []);

    useEffect(() => {
        if (!loanOfferDetails.data) return;

        const walletData = wallet ? wallet : {
            currency: "PHP"
        };

        const formattedLoanOfferDetails = formattedFetchLoanOfferDetails(loanOfferDetails.data, walletData);

        setFormattedLoanOfferDetailsToDisplay(formattedLoanOfferDetails);
    }, [loanOfferDetails.data])

    
    function formattedFetchLoanOfferDetails(loanOfferData, walletData) {

        const installmentPlans = []

        for (const interestRate of loanOfferData.interestRates) {
            installmentPlans.push({
                installmentRateAndInterval: `${interestRate.rateInterval} · ${formatInterestRate(interestRate.value)}%`,
                paymentDetails: `${walletData.currency} ${formatBigDecimal(interestRate.installmentAmount)} x ${interestRate.installmentsCount}`
            });
        }

        return {
            owner: {
                name: `${loanOfferData.owner.firstname} ${loanOfferData.owner.lastname}`,
                photoURL: "https://i.pinimg.com/736x/a4/2a/57/a42a571ae6268294ff6931e6b41d06cf.jpg"
            },
            header: `${formatLoanAmount(loanOfferData.loanAmount)} for ${loanOfferData.loanTerm} months`,
            loanAmount: `${walletData.currency} ${formatBigDecimal(loanOfferData.loanAmount)}`,
            loanTerm: `${loanOfferData.loanTerm} months`,
            installmentPlans: installmentPlans
        };
    }

    async function onClickInquire() {
        await startConversation(loanOfferViewSideBar.viewedLoanOfferId);
        navigate("/messages");
    }

    return (
        <LoanOfferDetailsView 
            onClickExit={onClickExit}
            detailsToDisplay={formattedLoanOfferDetailsToDisplay}
            isLoading={isLoading}
            isActive={isActive}
            currentView={currentView}
            onClickInquire={onClickInquire}
        />
    );
}