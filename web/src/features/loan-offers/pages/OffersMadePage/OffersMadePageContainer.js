import { useEffect, useState } from "react";
import OffersMadePageView from "./OffersMadePageView";

export default function OffersMadePageContainer() {

    const [loanOffersMade, setLoanOffersMade] = useState([]);
    const [makeLoanOfferModalIsOpen, setMakeLoanOfferModalIsOpen] = useState(false);

    
    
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