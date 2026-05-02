import { useContext } from "react";
import { WalletModalsContext } from "../WalletModalsContext";
import Modal from "../../../../shared/components/overlays/Modal";
import WalletDashboardOverlay from "../WalletDashboardOverlay/WalletDashboardOverlay";
import WalletDepositOverlay from "../WalletDepositOverlay/WalletDepositOverlay";
import WalletWithdrawalOverlay from "../WalletWithdrawalOverlay/WalletWithdrawalOverlay";
import AddPayoutAccountOverlay from "../AddPayoutAccountOverlay/AddPayoutAccountOverlay";
import ReceiptOverlay from "../ReceiptOverlay/ReceiptOverlay";



export function WalletModalRenderer({
    walletModalsContext
}) {

    return (
        <>
            <Modal
                isOpen={walletModalsContext.walletDashboard.isOpen}
                onClose={() => walletModalsContext.walletDashboard.setIsOpen(false)}
                modalLevel={11}
            >
                <WalletDashboardOverlay
                    onExit={() => walletModalsContext.walletDashboard.setIsOpen(false)}
                    setSavedPayoutAccounts={walletModalsContext.payoutAccounts.setSaved}
                    handleOnClickWalletDeposit={() => walletModalsContext.walletDeposit.setIsOpen(true)}
                    handleOnClickWalletWithdrawal={() => walletModalsContext.walletWithdrawal.setIsOpen(true)}
                />
            </Modal>

            <Modal
                isOpen={walletModalsContext.walletDeposit.isOpen}
                onClose={() => walletModalsContext.walletDeposit.setIsOpen(false)}
                modalLevel={12}
            >
                <WalletDepositOverlay
                    onExit={() => walletModalsContext.walletDeposit.setIsOpen(false)}
                />
            </Modal>

            <Modal
                isOpen={walletModalsContext.walletWithdrawal.isOpen}
                onClose={() => {
                    walletModalsContext.walletWithdrawal.setIsOpen(false);
                    walletModalsContext.payoutAccounts.setSelected(null);
                }}
                modalLevel={12}
            >
                <WalletWithdrawalOverlay
                    onExit={() => {
                        walletModalsContext.walletWithdrawal.setIsOpen(false);
                        walletModalsContext.payoutAccounts.setSelected(null);
                    }}
                    savedPayoutAccounts={walletModalsContext.payoutAccounts.saved}
                    setAddPayoutAccountOverlayIsOpen={walletModalsContext.addPayoutAccount.setIsOpen}
                    setPayoutMethodToAdd={walletModalsContext.payoutAccounts.setMethodToAdd}
                    selectedPayoutAccount={walletModalsContext.payoutAccounts.selected}
                    setSelectedPayoutAccount={walletModalsContext.payoutAccounts.setSelected}
                    setTransaction={walletModalsContext.transaction.setData}
                />
            </Modal>

            <Modal
                isOpen={walletModalsContext.addPayoutAccount.isOpen}
                onClose={() => walletModalsContext.addPayoutAccount.setIsOpen(false)}
                modalLevel={13}
            >
                <AddPayoutAccountOverlay
                    onExit={() => walletModalsContext.addPayoutAccount.setIsOpen(false)}
                    payoutMethodToAdd={walletModalsContext.payoutAccounts.methodToAdd}
                    setSavedPayoutAccounts={walletModalsContext.payoutAccounts.setSaved}
                    setAddPayoutAccountOverlayIsOpen={walletModalsContext.addPayoutAccount.setIsOpen}
                    setSelectedPayoutAccount={walletModalsContext.payoutAccounts.setSelected}
                />
            </Modal>

            <Modal
                isOpen={walletModalsContext.receipt.isOpen}
                onClose={() => walletModalsContext.receipt.setIsOpen(false)}
                modalLevel={13}
            >
                <ReceiptOverlay
                    transaction={walletModalsContext.transaction.data}
                    setTransaction={walletModalsContext.transaction.setData}
                    onExit={() => walletModalsContext.receipt.setIsOpen(false)}
                />
            </Modal>
        </>
    );
}