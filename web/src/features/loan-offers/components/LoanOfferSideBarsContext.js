import { createContext, useState } from "react";



export const LoanOfferSideBarsContext = createContext();

export function LoanOfferSideBarsProvider({ children }) {

    // useStates
    const [sideBarsState, setSideBarsState] = useState({
        loanOfferRequestsViewIsOpen: false,
        loanOfferViewIsOpen: false,
        loanOfferRequestsViewIsActive: false,
        loanOfferViewIsActive: false
    })
    const [viewedLoanOfferId, setViewedLoanOfferId] = useState(null);

    return (
        <LoanOfferSideBarsContext.Provider value={{
            loanOfferRequestsView: {
                isOpen: sideBarsState.loanOfferRequestsViewIsOpen,
                setIsOpen: (isOpen) => 
                    setSideBarsState(prev => ({ ...prev, loanOfferRequestsViewIsOpen: isOpen })),

                isActive: sideBarsState.loanOfferRequestsViewIsActive,
                setIsActive: (isActive) => 
                    setSideBarsState(prev => ({ ...prev, loanOfferRequestsViewIsActive: isActive }))
            },
            loanOfferView: {
                isOpen: sideBarsState.loanOfferViewIsOpen,
                setIsOpen: (isOpen) =>
                    setSideBarsState(prev => ({ ...prev, loanOfferViewIsOpen: isOpen })),
            
                isActive: sideBarsState.loanOfferViewIsActive,
                setIsActive: (isActive) =>
                    setSideBarsState(prev => ({ ...prev, loanOfferViewIsActive: isActive }))
            },
            viewedLoanOfferId: {
                value: viewedLoanOfferId,
                setValue: (id) => setViewedLoanOfferId(id)
            }
        }}>
            {children}
        </LoanOfferSideBarsContext.Provider>
    );
}