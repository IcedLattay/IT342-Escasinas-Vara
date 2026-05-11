import { createContext, useEffect, useState } from "react";



export const ModalViewsContext = createContext();

export function ModalViewsProvider({ children }) {

    // useStates
    const [payLoanModalContext, setPayLoanModalContext] = useState({
        isOpen: false,
    }); 

    const [receiptModalContext, setReceiptModalContext] = useState({
        isOpen: false,
        transactionDetails: null
    }); 


    useEffect(() => {
        if (!receiptModalContext.isOpen) {
            setReceiptModalContext(prev => ({...prev, transactionDetails: null}));
        }
    }, [receiptModalContext.transactionDetails])

    return (
        <ModalViewsContext.Provider value={{
            payLoanModal: {
                isOpen: payLoanModalContext.isOpen,
                setIsOpen: (isOpen) =>
                    setPayLoanModalContext(prev => ({ ...prev, isOpen: isOpen}))
            },
            
            receiptModal: {
                isOpen: receiptModalContext.isOpen,
                setIsOpen: (isOpen) =>
                    setReceiptModalContext(prev => ({ ...prev, isOpen: isOpen})),
                transactionDetails: receiptModalContext.transactionDetails,
                setTransactionDetails: (data) =>
                    setReceiptModalContext(prev => ({ ...prev, transactionDetails: data}))
            }
        }}>
            {children}
        </ModalViewsContext.Provider>
    );
}