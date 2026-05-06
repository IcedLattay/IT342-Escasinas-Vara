import SideBarMenuContainer from "../../../shared/components/SideBarMenu/SideBarMenuContainer";
import { Outlet } from "react-router-dom";
import styles from "./LayoutPage.module.css";
import { useState } from "react";
import HeaderContainer from "../../../shared/components/Header/HeaderContainer";
import { WalletModalsProvider } from "../../../features/wallet/components/WalletModalsContext";
import { SideBarViewsProvider } from "../../../shared/context/SideBarViewsContext";
import WalletModalRendererContainer from "../../../features/wallet/components/WalletModals/WalletModalsRendererContainer";
import SideBarRendererContainer from "../../../shared/components/SideBarRenderer/SideBarRendererContainer";
import { MessageOverlayProvider } from "../../../shared/context/MessageOverlayContext";
import { PagesProvider } from "../../../shared/context/PagesContext";

export default function Layout() {

    const [walletDashboardOverlayIsOpen, setWalletDashboardOverlayIsOpen] = useState(false);

    return (
        <WalletModalsProvider>
        <SideBarViewsProvider>
        <MessageOverlayProvider>
        <PagesProvider>
                <div className={styles.content}>
                    <SideBarMenuContainer />
                    <div className={styles.dynamicContent}>
                        <HeaderContainer />
                        <Outlet />

                        <WalletModalRendererContainer />
                        <SideBarRendererContainer />
                    </div>
                </div>
        </PagesProvider>
        </MessageOverlayProvider>
        </SideBarViewsProvider>
        </WalletModalsProvider>
    );
}