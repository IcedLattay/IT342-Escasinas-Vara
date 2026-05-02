import SideBarMenuContainer from "../../../shared/components/SideBarMenu/SideBarMenuContainer";
import { Outlet } from "react-router-dom";
import styles from "./LayoutPage.module.css";
import { useState } from "react";
import HeaderContainer from "../../../shared/components/Header/HeaderContainer";
import { WalletModalsProvider } from "../../../features/wallet/components/WalletModalsContext";
import WalletModalRendererContainer from "../../../features/wallet/components/WalletModals/WalletModalsRendererContainer";

export default function Layout() {

    const [walletDashboardOverlayIsOpen, setWalletDashboardOverlayIsOpen] = useState(false);

    return (
        <WalletModalsProvider>
            <div className={styles.content}>
                    <SideBarMenuContainer />
                    <div className={styles.dynamicContent}>
                        <HeaderContainer />
                        <Outlet />

                        <WalletModalRendererContainer />
                    </div>
            </div>
        </WalletModalsProvider>
    );
}