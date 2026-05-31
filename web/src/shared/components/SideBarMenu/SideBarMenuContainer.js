import { useLocation, useNavigate } from "react-router-dom";
import SideBarMenuView from "./SideBarMenuView";
import { useContext, useEffect, useRef, useState } from "react";
import { AuthContext } from "../../../security/AuthContext";
import { WalletModalsContext } from "../../../features/wallet/components/WalletModalsContext";
import { MessagesContext } from "../../context/MessagesContext";
import { ModalViewsContext } from "../../context/ModalViewsContext";
import { logout } from "../../../features/auth/api/AuthService";


export default function SideBarMenuContainer({}) {

    // useNavigate and useContext
    const navigate = useNavigate();
    const { setUser, setUserIsAuthenticated, user } = useContext(AuthContext);
    const walletModalsContext = useContext(WalletModalsContext);
    const { conversations } = useContext(MessagesContext);
    const modalsContext = useContext(ModalViewsContext);


    // useStates
    const [activeMenuButton, setActiveMenuButton] = useState("home");
    const [sidebarVisible, setSidebarVisible] = useState(false);
    const [profileOverlayIsOpen, setProfileOverlayIsOpen] = useState(false);
    const [editProfileOverlayIsOpen, setEditProfileOverlayIsOpen] = useState(false);

    // useRefs
    const profileButtonRef = useRef(null);

    const unreadCount = conversations.filter(c => c.isUnread).length;



    // helper functions
    function onSideBarClick() {
        setSidebarVisible(!sidebarVisible);
    }

    function goTo(pageKey, path) {
        setActiveMenuButton(pageKey);
        navigate(path);
    }

    function formatbadgeCount(num) {
        const val = parseInt(num);

        if (val > 9) return "9+"

        return `${val}`;
    }




    // JSX/Api calls
    async function onClickLogout() {
        try {
            const res = await logout();

            console.log("Logout successful");

            setUser(null);
            setUserIsAuthenticated(null);

            navigate("/login");
        } catch (error) {
            console.error("Logout failed:", error);
        }

    }

    return (
        <SideBarMenuView
            unreadCount={unreadCount}
            sidebar={{
                menuButton: {
                    activeButton: activeMenuButton,
                    goTo
                },
                isVisible: sidebarVisible,
                onToggle: onSideBarClick,
            }}
            profile={{
                buttonRef: profileButtonRef,
                isOpen: profileOverlayIsOpen,
                setIsOpen: setProfileOverlayIsOpen,
            }}
            user={user}
            walletModalsContext={walletModalsContext}
            formatbadgeCount={formatbadgeCount}
            modalsContext={modalsContext}
            onClickLogout={onClickLogout}
        />
    );
    
}