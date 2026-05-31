import { createContext, useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';

export const WalletModalsContext = createContext();

export function WalletModalsProvider({ children }) {

    // useLocation
    const location = useLocation();

    // useStates
    const [modalsState, setModalsState] = useState({
        walletDashboardIsOpen: false,
        walletDepositIsOpen: false,
        walletWithdrawalIsOpen: false,
        addPayoutAccountIsOpen: false,
        receiptIsOpen: false,
    });
    const [savedPayoutAccounts, setSavedPayoutAccounts] = useState([]);
    const [selectedPayoutAccount, setSelectedPayoutAccount] = useState(null);
    const [payoutMethodToAdd, setPayoutMethodToAdd] = useState(null);
    const [transaction, setTransaction] = useState(null);
    const [receiptData, setReceiptData] = useState(null);

    // useEffects
    useEffect(() => {
        const retrievedReceiptData = location.state?.receiptData;

        console.log("over here", retrievedReceiptData)

        if (retrievedReceiptData) {
            setReceiptData(retrievedReceiptData);
            // setSidebarVisible(true);
            setModalsState(prev => ({ 
                ...prev, 
                walletDashboardIsOpen: true, 
                receiptIsOpen: true 
            }));

            window.history.replaceState({}, document.title);
        }
    }, [location.state]);

    useEffect(() => {
    
        console.log("Transaction data:", receiptData);

        if (transaction) {
            
            switch (transaction.type) {
                case "Deposit":
                    setModalsState(prev => ({
                        ...prev,
                        walletDashboardIsOpen: true,
                        receiptIsOpen: true
                    }));

                    break;
                case "Withdrawal":
                    setModalsState(prev => ({
                        ...prev,
                        walletWithdrawalIsOpen: false,
                        receiptIsOpen: true
                    }));
                    setSelectedPayoutAccount(null);

                    break;
                default:
                    break;
            }
        }
    }, [transaction]);

    useEffect(() => {
        if (!modalsState.receiptIsOpen) {
            setTransaction(null);
        }
    }, [modalsState.receiptIsOpen])

    return (
        <WalletModalsContext.Provider value={{
            walletDashboard: {
                isOpen: modalsState.walletDashboardIsOpen,
                setIsOpen: (isOpen) => 
                    setModalsState(prev => ({ ...prev, walletDashboardIsOpen: isOpen })) 
            },
            walletDeposit: {
                isOpen: modalsState.walletDepositIsOpen,
                setIsOpen: (isOpen) => 
                    setModalsState(prev => ({ ...prev, walletDepositIsOpen: isOpen })) 
            },
            walletWithdrawal: {
                isOpen: modalsState.walletWithdrawalIsOpen,
                setIsOpen: (isOpen) => 
                    setModalsState(prev => ({ ...prev, walletWithdrawalIsOpen: isOpen }))
            },
            addPayoutAccount: {
                isOpen: modalsState.addPayoutAccountIsOpen,
                setIsOpen: (isOpen) => 
                    setModalsState(prev => ({ ...prev, addPayoutAccountIsOpen: isOpen }))
            },
            receipt: {
                isOpen: modalsState.receiptIsOpen,
                setIsOpen: (isOpen) => 
                    setModalsState(prev => ({ ...prev, receiptIsOpen: isOpen }))
            },
            payoutAccounts: {
                saved: savedPayoutAccounts,
                setSaved: setSavedPayoutAccounts,
                selected: selectedPayoutAccount,
                setSelected: setSelectedPayoutAccount,
                methodToAdd: payoutMethodToAdd,
                setMethodToAdd: setPayoutMethodToAdd
            },
            transaction: {
                data: transaction,
                setData: setTransaction,
            }
        }}>
            {children}
        </WalletModalsContext.Provider>
    )
}