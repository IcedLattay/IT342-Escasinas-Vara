import { createContext, useState } from "react";



export const SideBarViewsContext = createContext();

export function SideBarViewsProvider({ children }) {

    // useStates
    const [loanOfferViewSideBarState, setLoanOfferViewSideBarState] = useState({
        loanOfferViewIsOpen: true,
        loanOfferViewIsActive: true,
        viewedLoanOfferId: null,
    });
    const [loanRequestViewSideBarState, setLoanRequestViewSideBarState] = useState({
        loanRequestViewIsOpen: false,
        loanRequestViewIsActive: false,
        viewedLoanRequestId: null
    });
    const [loanOfferRequestsViewSideBarState, setLoanOfferRequestsViewSideBarState] = useState({
        loanOfferRequestsViewIsOpen: false,
        loanOfferRequestsViewIsActive: false,
    });

    return (
        <SideBarViewsContext.Provider value={{
            loanOfferRequestsViewSideBar: {
                isOpen: loanOfferRequestsViewSideBarState.loanOfferRequestsViewIsOpen,
                setIsOpen: (isOpen) => 
                    setLoanOfferRequestsViewSideBarState(prev => ({ ...prev, loanOfferRequestsViewIsOpen: isOpen })),

                isActive: loanOfferRequestsViewSideBarState.loanOfferRequestsViewIsActive,
                setIsActive: (isActive) => 
                    setLoanOfferRequestsViewSideBarState(prev => ({ ...prev, loanOfferRequestsViewIsActive: isActive }))
            },
            loanOfferViewSideBar: {
                isOpen: loanOfferViewSideBarState.loanOfferViewIsOpen,
                setIsOpen: (isOpen) =>
                    setLoanOfferViewSideBarState(prev => ({ ...prev, loanOfferViewIsOpen: isOpen })),
            
                isActive: loanOfferViewSideBarState.loanOfferViewIsActive,
                setIsActive: (isActive) =>
                    setLoanOfferViewSideBarState(prev => ({ ...prev, loanOfferViewIsActive: isActive })),
                viewedLoanOfferId: loanOfferViewSideBarState.viewedLoanOfferId,
                setViewedLoanOfferId: (id) => setLoanOfferViewSideBarState((prev) => ({ ...prev, viewedLoanOfferId: id}))
            },
            loanRequestViewSideBar: {
                isOpen: loanRequestViewSideBarState.loanRequestViewIsOpen,
                setIsOpen: (isOpen) =>
                    setLoanRequestViewSideBarState(prev => ({ ...prev, loanRequestViewIsOpen: isOpen })),
            
                isActive: loanRequestViewSideBarState.loanRequestViewIsActive,
                setIsActive: (isActive) =>
                    setLoanRequestViewSideBarState(prev => ({ ...prev, loanRequestViewIsActive: isActive })),
                viewedLoanRequestId: loanRequestViewSideBarState.viewedLoanRequestId,
                setViewedLoanRequestId: (id) => setLoanRequestViewSideBarState((prev) => ({ ...prev, viewedLoanRequestId: id}))
            },
        }}>
            {children}
        </SideBarViewsContext.Provider>
    );
}