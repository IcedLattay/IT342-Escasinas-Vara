import PayInstallmentModalContainer from "../../../features/loans/components/PayInstallmentModal/PayInstallmentModalContainer";
import Modal from "../overlays/Modal";
import ReceiptOverlay from "../../../features/wallet/components/ReceiptOverlay/ReceiptOverlay"; 

export default function ModalRenderer({
    modalsContext
}) {

    return (
        <>
            <Modal
                isOpen={modalsContext.payLoanModal.isOpen}
                onClose={() => modalsContext.payLoanModal.setIsOpen(false)}
                modalLevel={21}
            >
                <PayInstallmentModalContainer />
            </Modal>

            <Modal
                isOpen={modalsContext.receiptModal.isOpen}
                onClose={() => modalsContext.receiptModal.setIsOpen(false)}
                modalLevel={22}
            >
                <ReceiptOverlay
                    transaction={modalsContext.receiptModal.transactionDetails}
                    onExit={() => modalsContext.receiptModal.setIsOpen(false)}
                />
            </Modal>
        </>
    );
}