import styles from "./WalletDashboardOverlay.module.css";
import ExitOverlayButton from "../../../../shared/components/ExitOverlayButton/ExitOverlayButton";
import RightArrow from "../../../../shared/assets/vector-assets/RightArrow";
import TransactionItem from "../TransactionItem/TransactionItem";
import { formatBalance } from "../../utils/WalletHelpFunctions";
import buttonStyles from "../../../../shared/styles/ButtonStyles.module.css";
import transactionItemStyles from "../TransactionItem/TransactionItem.module.css";
import loadingStyles from "../../../../shared/styles/LoadingComponents.module.css";

export default function WalletDashboardOverlay({
    recentTransactions, 
    wallet,
    onExit,
    handleOnClickWalletDeposit,
    handleOnClickWalletWithdrawal,
    handleOnClickViewTransactions, 
}) {

    return (
        <div className={styles.content}>
            
            <div className={`${styles.section} ${styles.walletBalance}`}>
                <div className={styles.details}>
                    <p>Wallet Balance</p>

                    { wallet ?  
                    <p
                        style={{
                            height: "1.5rem",
                            fontSize: "1.25rem"
                        }}
                    >{`${wallet.currency} ${formatBalance(wallet.balance)}`}</p>
                    :
                    <div 
                        className={loadingStyles.loading}
                        style={{ 
                            width: "45%", 
                            height: "1.5rem",
                            borderRadius: "1rem"
                        }}
                    />
                    }
                </div>
                <div className={styles.buttonsContainer}>
                    <p 
                        className={`${buttonStyles.smallButton} ${buttonStyles.green}`}
                        onClick={handleOnClickWalletDeposit}
                    >Deposit to wallet</p>
                    <p 
                        className={`${buttonStyles.smallButton} ${buttonStyles.green}`}
                        onClick={handleOnClickWalletWithdrawal}
                    >Withdraw from wallet</p>
                </div>
            </div>

            <div className={`${styles.section} ${styles.transactionHistory}`}>
                <div className={`${buttonStyles.smallButton} ${buttonStyles.mono} ${buttonStyles.withIcon}`}>
                    <p>Transaction History</p>

                    <RightArrow width={.6} height={.6}/>
                </div>

                <div 
                    style={{
                        borderBottom: "1.5px solid #C3C3C3", 
                        width: "100%"
                    }} 
                />
                
                <div className={styles.transactionsList}>     
                {recentTransactions === null ? (

                Array.from({ length: 3 }).map((_, i, arr) => (
                    <div
                        key={i}
                        className={`${transactionItemStyles.transactionItem} ${transactionItemStyles.loading}`}
                    >
                        <div
                            className={`${transactionItemStyles.detailsLoading} ${loadingStyles.loading}`}
                        />
                    </div>
                ))

                ) : recentTransactions.length === 0 ? (

                    <div className={styles.emptyTransactions}>
                        No transactions yet
                    </div>

                ) : (

                recentTransactions.map((transaction, i) => (
                    <TransactionItem
                        key={transaction.id}
                        id={transaction.id}
                        direction={transaction.direction}
                        amount={transaction.amount}
                        activity={transaction.activity}
                        date={transaction.formattedCreatedAt}
                        isLast={i === recentTransactions.length - 1}
                    />
                ))

                )}
                </div>
            </div>
            
            <ExitOverlayButton 
                onClick={onExit}
                position={{
                    top: "1rem",
                    right: "1rem"
                }}
            />
        </div>
    );
}