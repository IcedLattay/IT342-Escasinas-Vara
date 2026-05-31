import { useContext } from "react";
import { WalletModalsContext } from "../WalletModalsContext";
import Modal from "../../../../shared/components/overlays/Modal";
import WalletDashboardOverlay from "../WalletDashboardOverlay/WalletDashboardOverlay";
import WalletDepositOverlay from "../WalletDepositOverlay/WalletDepositOverlay";
import WalletWithdrawalOverlay from "../WalletWithdrawalOverlay/WalletWithdrawalOverlay";
import AddPayoutAccountOverlay from "../AddPayoutAccountOverlay/AddPayoutAccountOverlay";
import ReceiptOverlay from "../ReceiptOverlay/ReceiptOverlay";



export function WalletModalRenderer({
    modalsContext
}) {

    return (
        <>
            <Modal
                isOpen={modalsContext.walletDashboardModal.isOpen}
                onClose={() => modalsContext.walletDashboardModal.setIsOpen(false)}
                modalLevel={11}
            >
                <WalletDashboardOverlay
                    onExit={() => modalsContext.walletDashboardModal.setIsOpen(false)}
                    setSavedPayoutAccounts={modalsContext.walletWithdrawalModal.setSavedPayoutAccounts}
                    handleOnClickWalletDeposit={() => modalsContext.walletDepositModal.setIsOpen(true)}
                    handleOnClickWalletWithdrawal={() => modalsContext.walletWithdrawalModal.setIsOpen(true)}
                />
            </Modal>

            <Modal
                isOpen={modalsContext.walletDepositModal.isOpen}
                onClose={() => modalsContext.walletDepositModal.setIsOpen(false)}
                modalLevel={12}
            >
                <WalletDepositOverlay
                    onExit={() => modalsContext.walletDepositModal.setIsOpen(false)}
                />
            </Modal>

            <Modal
                isOpen={modalsContext.walletWithdrawalModal.isOpen}
                onClose={() => {
                    modalsContext.walletWithdrawalModal.setIsOpen(false);
                    modalsContext.walletWithdrawalModal.setSavedPayoutAccounts(null);
                }}
                modalLevel={12}
            >
                <WalletWithdrawalOverlay
                    onExit={() => {
                        modalsContext.walletWithdrawalModal.setIsOpen(false);
                        modalsContext.walletWithdrawalModal.setSavedPayoutAccounts(null);
                    }}
                    savedPayoutAccounts={modalsContext.walletWithdrawalModal.savedPayoutAccounts}
                    setAddPayoutAccountOverlayIsOpen={modalsContext.addPayoutAccountModal.setIsOpen}
                    setPayoutMethodToAdd={modalsContext.walletWithdrawalModal.setPayoutMethodToAdd}
                    selectedPayoutAccount={modalsContext.walletWithdrawalModal.selectedPayoutAccount}
                    setSelectedPayoutAccount={modalsContext.walletWithdrawalModal.setSelectedPayoutAccount}
                    setTransaction={modalsContext.receiptModal.setTransactionDetails}
                />
            </Modal>

            <Modal
                isOpen={modalsContext.addPayoutAccountModal.isOpen}
                onClose={() => modalsContext.addPayoutAccountModal.setIsOpen(false)}
                modalLevel={13}
            >
                <AddPayoutAccountOverlay
                    onExit={() => modalsContext.addPayoutAccountModal.setIsOpen(false)}
                    payoutMethodToAdd={modalsContext.walletWithdrawalModal.payoutMethodToAdd}
                    setSavedPayoutAccounts={modalsContext.walletWithdrawalModal.setSavedPayoutAccounts}
                    setAddPayoutAccountOverlayIsOpen={modalsContext.addPayoutAccountModal.setIsOpen}
                    setSelectedPayoutAccount={modalsContext.walletWithdrawalModal.setSelectedPayoutAccount}
                />
            </Modal>
        </>
    );
}