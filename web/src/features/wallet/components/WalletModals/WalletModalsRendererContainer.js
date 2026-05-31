import { useContext } from "react";
import { WalletModalRenderer } from "./WalletModalsRenderer";
import { WalletModalsContext } from "../WalletModalsContext";
import { ModalViewsContext } from "../../../../shared/context/ModalViewsContext";

export default function WalletModalRendererContainer() {
    const modalsContext = useContext(ModalViewsContext);

    return (
        <WalletModalRenderer 
            modalsContext={modalsContext}
        />
    );
}