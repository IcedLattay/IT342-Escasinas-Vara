import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../../../../security/AuthContext";
import { formatBigDecimal } from "../../../../shared/utils/FormatterFunctions";
import { SideBarViewsContext } from "../../../../shared/context/SideBarViewsContext";
import { handleAmountOnBlur } from "../../../wallet/utils/WalletHelpFunctions";
import PayInstallmentModalView from "./PayInstallmentModalView";
import { ModalViewsContext } from "../../../../shared/context/ModalViewsContext";
import { payInstallment } from "../../api/LoansService";
import { MessageOverlayContext } from "../../../../shared/context/MessageOverlayContext";
import { PagesContext } from "../../../../shared/context/PagesContext";

export default function PayInstallmentModalContainer() {

    const { wallet, refreshWalletData } = useContext(AuthContext);
    const sideBarsContext = useContext(SideBarViewsContext);
    const modalsContext = useContext(ModalViewsContext);
    const messageOverlayContext = useContext(MessageOverlayContext);
    const pagesContext = useContext(PagesContext);
    
    const [amountField, setAmountField] = useState({
        amount: "",
        isGreaterThanZero: false,
        isWithinRemaining: true,
        isWithinBalance: true
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    if (!sideBarsContext.myLoanViewSideBar.currentInstallmentDetails) {
        return null;
    }

    const installmentData = sideBarsContext.myLoanViewSideBar.currentInstallmentDetails;

    const detailsToDisplay = formatData(installmentData, wallet);

    function formatData(installmentData, walletData) {
        const currency = walletData ? walletData.currency : "PHP";
        const balance = walletData ? walletData.balance : "90000.00";
        
        return {
            availableFunds: `${currency} ${formatBigDecimal(balance)}`,
            remainingAmount: `${currency} ${formatBigDecimal(installmentData.remainingAmount)}`
        };
    }

    function handleAmountFieldOnChange(input) {
        const val = input;
    
        if (!/^\d+(\.\d{0,2})?$|^\d*$/.test(val) && val !== "") return;
    
        const cleaned = val.replace(/^0+(?=\d)/, "");
    
        const amount = parseFloat(cleaned || "0");
        const balance = parseFloat(wallet ? wallet.balance : "5000.00");
    
        setAmountField({
            amount: cleaned,
            isGreaterThanZero: amount > 0,
            isWithinRemaining: amount <= installmentData.remainingAmount,
            isWithinBalance: amount <= balance
        });
    }

    function handleAmountFieldOnBlur() {
        const setAmount = (data) => {
            setAmountField(prev => ({...prev, amount: data}));
        };
        handleAmountOnBlur(amountField.amount, setAmount)
    }

    async function handleOnSubmit(params) {
        setIsSubmitting(true);

        const paymentFormData = {
            amount: amountField.amount
        };

        const loanId = sideBarsContext.myLoanViewSideBar.viewedMyLoanId;

        try {
            const res = await payInstallment(loanId, paymentFormData);
            const loan = res.data.data.loan;
            const transaction = res.data.data.transaction;

            pagesContext.myLoansPage.refreshMyLoans();
            
            modalsContext.payLoanModal.setIsOpen(false);
            sideBarsContext.myLoanViewSideBar.setViewedMyLoanDetails(loan);
            modalsContext.receiptModal.setTransactionDetails(transaction);
            modalsContext.receiptModal.setIsOpen(true);

            refreshWalletData();

            if (loan.status === "Closed") {
                sideBarsContext.myLoanViewSideBar.setIsActive(false);

                setTimeout(() => {
                    sideBarsContext.myLoanViewSideBar.setIsOpen(false);
                    
                    sideBarsContext.myLoanViewSideBar.setViewedMyLoanId(null);
                    sideBarsContext.myLoanViewSideBar.setViewedMyLoanDetails(null);
                    sideBarsContext.myLoanViewSideBar.currentInstallmentDetails(null);

                    messageOverlayContext.setTimeVisible(6000);
                    messageOverlayContext.setMessage("Congratulations! You have fully paid your loan.");
                    messageOverlayContext.setIsOpen(true);
                }, 300);
            }
            
        } catch (err) {
            console.log(err);
        } finally {
            setIsSubmitting(false);
        }
    }

    return (
        <PayInstallmentModalView 
            onClickExit={() => {
                modalsContext.payLoanModal.setIsOpen(false);
            }}
            onClickSubmit={handleOnSubmit}
            detailsToDisplay={detailsToDisplay}
            amountField={{
                amount: amountField.amount,
                isGreaterThanZero: amountField.isGreaterThanZero,
                isWithinRemaining: amountField.isWithinRemaining,
                isWithinBalance: amountField.isWithinBalance,
                handleAmountFieldOnChange,
                handleAmountFieldOnBlur
            }}
            isSubmitting={isSubmitting}
            wallet={wallet}
        />
    );
}