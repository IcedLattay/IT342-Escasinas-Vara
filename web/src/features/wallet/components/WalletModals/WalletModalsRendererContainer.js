import { useContext } from "react";
import { WalletModalRenderer } from "./WalletModalsRenderer";
import { WalletModalsContext } from "../WalletModalsContext";

export default function WalletModalRendererContainer() {
    const walletModalsContext = useContext(WalletModalsContext);

    return (
        <WalletModalRenderer 
            walletModalsContext={walletModalsContext} 
        />
    );
}