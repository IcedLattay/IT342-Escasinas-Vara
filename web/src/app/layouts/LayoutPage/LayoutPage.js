import SideBarMenuContainer from "../../../shared/components/SideBarMenu/SideBarMenuContainer";
import { Outlet } from "react-router-dom";
import styles from "./LayoutPage.module.css";
import { useState } from "react";
import HeaderContainer from "../../../shared/components/Header/HeaderContainer";
import { WalletModalsProvider } from "../../../features/wallet/components/WalletModalsContext";
import { LoanOfferSideBarsProvider } from "../../../features/loan-offers/components/LoanOfferSideBarsContext";
import WalletModalRendererContainer from "../../../features/wallet/components/WalletModals/WalletModalsRendererContainer";
import LoanOfferSideBarsRendererContainer from "../../../features/loan-offers/components/SideBarViews/LoanOfferSideBarsRendererContainer";

export default function Layout() {

    const [walletDashboardOverlayIsOpen, setWalletDashboardOverlayIsOpen] = useState(false);

    return (
        <WalletModalsProvider>
            <LoanOfferSideBarsProvider>
                <div className={styles.content}>
                    <SideBarMenuContainer />
                    <div className={styles.dynamicContent}>
                        <HeaderContainer />
                        <Outlet />

                        <WalletModalRendererContainer />
                        <LoanOfferSideBarsRendererContainer />
                    </div>
                </div>
            </LoanOfferSideBarsProvider>
        </WalletModalsProvider>
    );
}