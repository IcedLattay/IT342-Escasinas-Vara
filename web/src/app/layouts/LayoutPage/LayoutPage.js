import SideBarMenuContainer from "../../../shared/components/SideBarMenu/SideBarMenuContainer";
import { Outlet } from "react-router-dom";
import styles from "./LayoutPage.module.css";
import { useEffect, useState } from "react";
import HeaderContainer from "../../../shared/components/Header/HeaderContainer";
import { WalletModalsProvider } from "../../../features/wallet/components/WalletModalsContext";
import { SideBarViewsProvider } from "../../../shared/context/SideBarViewsContext";
import WalletModalRendererContainer from "../../../features/wallet/components/WalletModals/WalletModalsRendererContainer";
import SideBarRendererContainer from "../../../shared/components/SideBarRenderer/SideBarRendererContainer";
import { MessageOverlayProvider } from "../../../shared/context/MessageOverlayContext";
import { PagesProvider } from "../../../shared/context/PagesContext";
import { ModalViewsProvider } from "../../../shared/context/ModalViewsContext"; 
import ModalRendererContainer from "../../../shared/components/ModalRenderer/ModalRendererContainer";
import { useMessages } from "../../../features/messages/hooks/useMessages";
import { MessagesContext } from "../../../shared/context/MessagesContext";

export default function Layout() {
    const {
        conversations,
        activeConvoId,
        activeConvo,
        currentUser,
        getConvosOnMount,
        getConvosMessagesOnMount,
        openConvo,
        sendMessage,
        retryMessage,
        startConversation,
        simulateIncoming,
      } = useMessages();
    const [walletDashboardOverlayIsOpen, setWalletDashboardOverlayIsOpen] = useState(false);

    useEffect(() => {
        console.log("Get Convos on mount");
        getConvosOnMount();
    }, [getConvosOnMount]);

    return (
        <MessagesContext.Provider value={{ 
            conversations,
            activeConvoId,
            activeConvo,
            currentUser,
            getConvosMessagesOnMount,
            openConvo,
            sendMessage,
            startConversation,
            retryMessage,
            simulateIncoming
        }} >
        <WalletModalsProvider>
        <SideBarViewsProvider>
        <MessageOverlayProvider>
        <PagesProvider>
        <ModalViewsProvider>
                <div className={styles.content}>
                    <SideBarMenuContainer />
                    <div className={styles.dynamicContent}>
                        <Outlet />

                        <ModalRendererContainer />
                        <WalletModalRendererContainer />
                        <SideBarRendererContainer />
                    </div>
                </div>
        </ModalViewsProvider>
        </PagesProvider>
        </MessageOverlayProvider>
        </SideBarViewsProvider>
        </WalletModalsProvider>
        </MessagesContext.Provider>
    );
}