import { useEffect, useRef, useState } from "react";
import OffersMadePageView from "./OffersMadePageView";
import { fetchMyOffersMade } from "../../api/LoanOffersService";

export default function OffersMadePageContainer() {

    const [loanOffersMade, setLoanOffersMade] = useState([]);
    const [makeLoanOfferModalIsOpen, setMakeLoanOfferModalIsOpen] = useState(false);

    const fetched = useRef(false);

    // useEffects
    useEffect(() => {
        if (fetched.current) return;

        fetched.current = true;

        async function fetchMyLoanOffersMadeOnMount() {
            try {
                
                const res = await fetchMyOffersMade();

                const openLoanOffersMade = res.data.data.openLoanOffersMade;

                console.log("Retrieved loan offers:", openLoanOffersMade);

                setLoanOffersMade(openLoanOffersMade);
            } catch (err) {

            }
        }

        fetchMyLoanOffersMadeOnMount();
    }, []);
    
    
    return (
        <OffersMadePageView
            makeLoanOfferModal={{
                isOpen: makeLoanOfferModalIsOpen,
                setIsOpen: setMakeLoanOfferModalIsOpen
            }}
            loanOffersMade={{
                loanOffersMade: loanOffersMade,
                set: setLoanOffersMade
            }}
        />
    );
}