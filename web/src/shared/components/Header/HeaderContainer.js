import { useContext } from "react";
import { AuthContext } from "../../../security/AuthContext";
import HeaderView from "./HeaderView";
import { WalletModalsContext } from "../../../features/wallet/components/WalletModalsContext";



export default function HeaderContainer({}) {
    
    const walletModalsContext = useContext(WalletModalsContext);
    const { wallet } = useContext(AuthContext);

    return (
        <HeaderView 
            wallet={wallet}
            setWalletDashboardOverlayIsOpen={walletModalsContext.walletDashboard.setIsOpen}
        />
    );
}