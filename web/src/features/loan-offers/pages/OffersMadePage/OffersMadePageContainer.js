import { useState } from "react";
import OffersMadePageView from "./OffersMadePageView";

export default function OffersMadePageContainer() {

    const [loanOffersMade, setLoanOffersMade] = useState({});
    const [makeLoanOfferModalIsOpen, setMakeLoanOfferModalIsOpen] = useState(true);


    
    
    return (
        <OffersMadePageView
            makeLoanOfferModal={{
                isOpen: makeLoanOfferModalIsOpen,
                setIsOpen: setMakeLoanOfferModalIsOpen
            }}
        />
    );
}