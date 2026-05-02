import { useLocation, useNavigate } from "react-router-dom";
import SideBarMenuView from "./SideBarMenuView";
import { useContext, useEffect, useRef, useState } from "react";
import { AuthContext } from "../../../security/AuthContext";
import { WalletModalsContext } from "../../../features/wallet/components/WalletModalsContext";


export default function SideBarMenuContainer({}) {

    // useNavigate and useContext
    const navigate = useNavigate();
    const { setUser, setUserIsAuthenticated, authenticatedUser } = useContext(AuthContext);
    const walletModalsContext = useContext(WalletModalsContext);



    // useStates
    const [activeMenuButton, setActiveMenuButton] = useState("home");
    const [sidebarVisible, setSidebarVisible] = useState(false);
    const [profileOverlayIsOpen, setProfileOverlayIsOpen] = useState(false);
    const [editProfileOverlayIsOpen, setEditProfileOverlayIsOpen] = useState(false);

    // useRefs
    const profileButtonRef = useRef(null);



    // helper functions
    function onSideBarClick() {
        setSidebarVisible(!sidebarVisible);
    }

    function goTo(pageKey, path) {
        setActiveMenuButton(pageKey);
        navigate(path);
    }




    // JSX/Api calls
    async function logout() {
        try {
            
            const token = localStorage.getItem("token")
            
            const response = await fetch("http://localhost:8080/logout", {
                method: "POST",
                headers: { "Authorization": `Bearer ${token}` }
            });

            if (response.ok) {
                console.log("Logout successful");

                localStorage.removeItem("token");

                setUser(null);
                setUserIsAuthenticated(null);

                navigate("/login");
            }
        } catch (error) {
            console.error("Logout failed:", error);
        }

    }

    return (
        <SideBarMenuView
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
            user={{
                authenticatedUser,
            }}
            overlays={{
                editProfile: {
                    isOpen: editProfileOverlayIsOpen,
                    setIsOpen: setEditProfileOverlayIsOpen
                }
            }}
            walletModalsContext={walletModalsContext}
        />
    );
    
}