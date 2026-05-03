import { useContext } from "react";
import LoanOfferDetailsView from "./LoanOfferDetailsView";
import { LoanOfferSideBarsContext } from "../../LoanOfferSideBarsContext";

export default function LoanOfferDetailsContainer({
    onClickExit
}) {

    return (
        <LoanOfferDetailsView 
            onClickExit={onClickExit}
        />
    );
}