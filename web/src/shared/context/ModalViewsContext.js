import { createContext, useEffect, useState } from "react";



export const ModalViewsContext = createContext();

export function ModalViewsProvider({ children }) {

    // useStates
    const [walletDashboardModalContext, setWalletDashboardModalContext] = useState({
        isOpen: false,
    });

    const [walletDepositModalContext, setWalletDepositModalContext] = useState({
        isOpen: false,
    });

    const [walletWithdrawalModalContext, setWalletWithdrawalModalContext] = useState({
        isOpen: false,
        savedPayoutAccounts: [],
        selectedPayoutAccount: null,
        payoutMethodToAdd: null
    });

    const [addPayoutAccountModalContext, setAddPayoutAccountModalContext] = useState({
        isOpen: false,
    });

    const [payLoanModalContext, setPayLoanModalContext] = useState({
        isOpen: false,
    }); 

    const [receiptModalContext, setReceiptModalContext] = useState({
        isOpen: false,
        transactionDetails: null
    });
    
    // const [profileModalContext, setProfileModalContext] = useState({
    //     isOpen: false,
    // })

    const [editProfileModalContext, setEditProfileModalContext] = useState({
        isOpen: false,
    })

    const [profilePictureModalContext, setProfilePictureModalContext] = useState({
        isOpen: false,
        imageSrc: null,
    });

    useEffect(() => {
        if (receiptModalContext.transactionDetails) {
            setReceiptModalContext(prev => ({...prev, isOpen: true}));
            setWalletDashboardModalContext(prev => ({...prev, isOpen: true}));
        }
    }, [receiptModalContext.transactionDetails]);

    useEffect(() => {
        if (!receiptModalContext.isOpen) {
            setReceiptModalContext(prev => ({...prev, transactionDetails: null}));
        }
    }, [receiptModalContext.transactionDetails])

    return (
        <ModalViewsContext.Provider value={{
            walletDashboardModal: {
                isOpen: walletDashboardModalContext.isOpen,
                setIsOpen: (isOpen) =>
                    setWalletDashboardModalContext(prev => ({ ...prev, isOpen: isOpen}))
            },
            
            walletDepositModal: {
                isOpen: walletDepositModalContext.isOpen,
                setIsOpen: (isOpen) =>
                    setWalletDepositModalContext(prev => ({ ...prev, isOpen: isOpen}))
            },
            
            walletWithdrawalModal: {
                isOpen: walletWithdrawalModalContext.isOpen,
                setIsOpen: (isOpen) =>
                    setWalletWithdrawalModalContext(prev => ({ ...prev, isOpen: isOpen})),
                savedPayoutAccounts: walletWithdrawalModalContext.savedPayoutAccounts,
                setSavedPayoutAccounts: (data) =>
                    setWalletWithdrawalModalContext(prev => ({ ...prev, savedPayoutAccounts: data})),
                selectedPayoutAccount: walletWithdrawalModalContext.selectedPayoutAccount,
                setSelectedPayoutAccount: (data) =>
                    setWalletWithdrawalModalContext(prev => ({ ...prev, selectedPayoutAccount: data})),
                payoutMethodToAdd: walletWithdrawalModalContext.payoutMethodToAdd,
                setPayoutMethodToAdd: (data) =>
                    setWalletWithdrawalModalContext(prev => ({ ...prev, payoutMethodToAdd: data}))
            },
            
            addPayoutAccountModal: {
                isOpen: addPayoutAccountModalContext.isOpen,
                setIsOpen: (isOpen) =>
                    setAddPayoutAccountModalContext(prev => ({ ...prev, isOpen: isOpen}))
            },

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
            },

            editProfileModal: {
                
                isOpen: editProfileModalContext.isOpen,
                setIsOpen: (isOpen) =>
                    setEditProfileModalContext(prev => ({ ...prev, isOpen: isOpen}))
            },
            
            // profileModal: {
                
            //     isOpen: profileModalContext.isOpen,
            //     setIsOpen: (isOpen) =>
            //         setProfileModalContext(prev => ({ ...prev, isOpen: isOpen}))
            // }

            profilePictureModal: {
                isOpen: profilePictureModalContext.isOpen,
                imageSrc: profilePictureModalContext.imageSrc,
                open: (imageSrc) => {
                    console.log("2. context received:", imageSrc); // add this
                    setProfilePictureModalContext({ isOpen: true, imageSrc })
                },
                close: () =>
                    setProfilePictureModalContext({ isOpen: false, imageSrc: null }),
            },
        }}>
            {children}
        </ModalViewsContext.Provider>
    );
}