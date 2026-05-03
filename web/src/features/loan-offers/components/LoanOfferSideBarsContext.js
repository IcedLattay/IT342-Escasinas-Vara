import { createContext, useState } from "react";



export const LoanOfferSideBarsContext = createContext();

export function LoanOfferSideBarsProvider({ children }) {

    // useStates
    const [sideBarsState, setSideBarsState] = useState({
        loanOfferRequestsViewIsOpen: true,
        loanOfferViewIsOpen: true,
        loanOfferRequestsViewIsClosing: false,
        loanOfferViewIsClosing: false
    })

    return (
        <LoanOfferSideBarsContext.Provider value={{
            loanOfferRequestsView: {
                isOpen: sideBarsState.loanOfferRequestsViewIsOpen,
                setIsOpen: (isOpen) => 
                    setSideBarsState(prev => ({ ...prev, loanOfferRequestsViewIsOpen: isOpen })),
                isClosing: sideBarsState.loanOfferRequestsViewIsClosing,
                setIsClosing: (isClosing) => 
                    setSideBarsState(prev => ({ ...prev, loanOfferRequestsViewIsClosing: isClosing }))
            },
            loanOfferView: {
                isOpen: sideBarsState.loanOfferViewIsOpen,
                setIsOpen: (isOpen) => 
                    setSideBarsState(prev => ({ ...prev, loanOfferViewIsOpen: isOpen })),
                isClosing: sideBarsState.loanOfferViewIsClosing,
                setIsClosing: (isClosing) => 
                    setSideBarsState(prev => ({ ...prev, loanOfferViewIsClosing: isClosing }))
            }
        }}>
            {children}
        </LoanOfferSideBarsContext.Provider>
    );
}