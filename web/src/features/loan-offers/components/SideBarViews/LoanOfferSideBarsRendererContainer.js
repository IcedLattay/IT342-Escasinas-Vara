import { useContext } from "react";
import LoanOfferSideBarsRenderer from "./LoanOfferSideBarsRenderer";
import { LoanOfferSideBarsContext } from "../LoanOfferSideBarsContext";

export default function LoanOfferSideBarsRendererContainer() {
    
    const sideBarsContext = useContext(LoanOfferSideBarsContext);
    
    return (
        <LoanOfferSideBarsRenderer
            sideBarsContext={sideBarsContext}
        />
    );
}