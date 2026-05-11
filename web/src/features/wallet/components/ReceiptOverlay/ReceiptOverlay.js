import ReceiptOverlayContainer from "./ReceiptOverlayContainer";

export default function ReceiptOverlay({ 
    transaction,
    onExit,
}) {
    
    return (
        <ReceiptOverlayContainer
            transaction={transaction}
            onExit={onExit}
        />
    );

}