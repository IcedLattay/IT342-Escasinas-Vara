import { createContext, useEffect, useState } from "react";



export const SideBarViewsContext = createContext();

export function SideBarViewsProvider({ children }) {

    // useStates
    const [loanOfferViewSideBarState, setLoanOfferViewSideBarState] = useState({
        loanOfferViewIsOpen: false,
        loanOfferViewIsActive: false,
        viewedLoanOfferId: null,
        viewedLoanOfferDetails: null
    });
    const [loanRequestViewSideBarState, setLoanRequestViewSideBarState] = useState({
        loanRequestViewIsOpen: false,
        loanRequestViewIsActive: false,
        viewedLoanRequestId: null,
        viewedLoanRequestDetails: null
    });
    const [loanOfferMadeViewSideBarState, setLoanOfferMadeViewSideBarState] = useState({
        loanOfferMadeViewIsOpen: false,
        loanOfferMadeViewIsActive: false,
        viewedLoanOfferMadeId: null,
        viewedLoanOfferMadeDetails: null,
        viewedOfferRequestId: null
    });
    const [issuedLoanViewSideBarState, setIssuedLoanViewSideBarState] = useState({
        issuedLoanViewIsOpen: false,
        issuedLoanViewIsActive: false,
        viewedIssuedLoanId: null,
        viewedIssuedLoanDetails: null
    });
    const [myLoanViewSideBarState, setMyLoanViewSideBarState] = useState({
        myLoanViewIsOpen: false,
        myLoanViewIsActive: false,
        viewedMyLoanId: null,
        viewedMyLoanDetails: null,
        currentInstallmentDetails: null,
    });

    useEffect(() => {
        if (loanOfferViewSideBarState.loanOfferViewIsOpen ||
            loanRequestViewSideBarState.loanRequestViewIsOpen ||
            loanOfferMadeViewSideBarState.loanOfferMadeViewIsOpen ||
            issuedLoanViewSideBarState.issuedLoanViewIsOpen ||
            myLoanViewSideBarState.myLoanViewIsOpen
        ) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }

        return () => {
            document.body.style.overflow = "";
        };
    }, [
        loanOfferViewSideBarState.loanOfferViewIsOpen, 
        loanRequestViewSideBarState.loanRequestViewIsOpen, 
        loanOfferMadeViewSideBarState.loanOfferMadeViewIsOpen,
        issuedLoanViewSideBarState.issuedLoanViewIsOpen,
        myLoanViewSideBarState.myLoanViewIsOpen
    ]);

    return (
        <SideBarViewsContext.Provider value={{
            loanOfferViewSideBar: {
                isOpen: loanOfferViewSideBarState.loanOfferViewIsOpen,
                setIsOpen: (isOpen) =>
                    setLoanOfferViewSideBarState(prev => ({ ...prev, loanOfferViewIsOpen: isOpen })),
            
                isActive: loanOfferViewSideBarState.loanOfferViewIsActive,
                setIsActive: (isActive) =>
                    setLoanOfferViewSideBarState(prev => ({ ...prev, loanOfferViewIsActive: isActive })),
                
                viewedLoanOfferId: loanOfferViewSideBarState.viewedLoanOfferId,
                setViewedLoanOfferId: (id) => setLoanOfferViewSideBarState((prev) => ({ ...prev, viewedLoanOfferId: id})),
                
                viewedLoanOfferDetails: loanOfferViewSideBarState.viewedLoanOfferDetails,
                setViewedLoanOfferDetails: (data) => setLoanOfferViewSideBarState((prev) => ({...prev, viewedLoanOfferDetails: data}))
            },
            loanRequestViewSideBar: {
                isOpen: loanRequestViewSideBarState.loanRequestViewIsOpen,
                setIsOpen: (isOpen) =>
                    setLoanRequestViewSideBarState(prev => ({ ...prev, loanRequestViewIsOpen: isOpen })),
            
                isActive: loanRequestViewSideBarState.loanRequestViewIsActive,
                setIsActive: (isActive) =>
                    setLoanRequestViewSideBarState(prev => ({ ...prev, loanRequestViewIsActive: isActive })),
                
                viewedLoanRequestId: loanRequestViewSideBarState.viewedLoanRequestId,
                setViewedLoanRequestId: (id) => setLoanRequestViewSideBarState((prev) => ({ ...prev, viewedLoanRequestId: id})),
                
                viewedLoanRequestDetails: loanRequestViewSideBarState.viewedLoanRequestDetails,
                setViewedLoanRequestDetails: (data) => setLoanRequestViewSideBarState((prev) => ({...prev, viewedLoanRequestDetails: data}))
            },
            loanOfferMadeViewSideBar: {
                isOpen: loanOfferMadeViewSideBarState.loanOfferMadeViewIsOpen,
                setIsOpen: (isOpen) =>
                    setLoanOfferMadeViewSideBarState(prev => ({ ...prev, loanOfferMadeViewIsOpen: isOpen })),
            
                isActive: loanOfferMadeViewSideBarState.loanOfferMadeViewIsActive,
                setIsActive: (isActive) =>
                    setLoanOfferMadeViewSideBarState(prev => ({ ...prev, loanOfferMadeViewIsActive: isActive })),

                viewedLoanOfferMadeId: loanOfferMadeViewSideBarState.viewedLoanOfferMadeId,
                setViewedLoanOfferMadeId: (id) => setLoanOfferMadeViewSideBarState((prev) => ({ ...prev, viewedLoanOfferMadeId: id})),

                viewedOfferRequestId: loanOfferMadeViewSideBarState.viewedOfferRequestId,
                setViewedOfferRequestId: (id) => setLoanOfferMadeViewSideBarState((prev) => ({ ...prev, viewedOfferRequestId: id})),

                viewedLoanOfferMadeDetails: loanOfferMadeViewSideBarState.viewedLoanOfferMadeDetails,
                setViewedLoanOfferMadeDetails: (data) => setLoanOfferMadeViewSideBarState((prev) => ({...prev, viewedLoanOfferMadeDetails: data}))
            },
            issuedLoanViewSideBar: {
                isOpen: issuedLoanViewSideBarState.issuedLoanViewIsOpen,
                setIsOpen: (isOpen) =>
                    setIssuedLoanViewSideBarState(prev => ({ ...prev, issuedLoanViewIsOpen: isOpen })),
            
                isActive: issuedLoanViewSideBarState.issuedLoanViewIsActive,
                setIsActive: (isActive) =>
                    setIssuedLoanViewSideBarState(prev => ({ ...prev, issuedLoanViewIsActive: isActive })),

                viewedIssuedLoanId: issuedLoanViewSideBarState.viewedIssuedLoanId,
                setViewedIssuedLoanId: (id) => setIssuedLoanViewSideBarState((prev) => ({ ...prev, viewedIssuedLoanId: id})),

                viewedIssuedLoanDetails: issuedLoanViewSideBarState.viewedIssuedLoanDetails,
                setViewedIssuedLoanDetails: (data) => setIssuedLoanViewSideBarState((prev) => ({...prev, viewedIssuedLoanDetails: data}))
            },
            myLoanViewSideBar: {
                isOpen: myLoanViewSideBarState.myLoanViewIsOpen,
                setIsOpen: (isOpen) =>
                    setMyLoanViewSideBarState(prev => ({ ...prev, myLoanViewIsOpen: isOpen })),
            
                isActive: myLoanViewSideBarState.myLoanViewIsActive,
                setIsActive: (isActive) =>
                    setMyLoanViewSideBarState(prev => ({ ...prev, myLoanViewIsActive: isActive })),

                viewedMyLoanId: myLoanViewSideBarState.viewedMyLoanId,
                setViewedMyLoanId: (id) => setMyLoanViewSideBarState((prev) => ({ ...prev, viewedMyLoanId: id})),

                viewedMyLoanDetails: myLoanViewSideBarState.viewedMyLoanDetails,
                setViewedMyLoanDetails: (data) => setMyLoanViewSideBarState((prev) => ({...prev, viewedMyLoanDetails: data})),
                
                currentInstallmentDetails: myLoanViewSideBarState.currentInstallmentDetails,
                setCurrentInstallmentDetails: (data) => setMyLoanViewSideBarState((prev) => ({...prev, currentInstallmentDetails: data}))
            }
        }}>
            {children}
        </SideBarViewsContext.Provider>
    );
}