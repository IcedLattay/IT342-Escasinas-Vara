import { useContext, useState } from "react";
import AccountOverlayView from "./AccountOverlayView";
import { AuthContext } from "../../../../security/AuthContext";


export default function AccountOverlayContainer({
    onClickLogout,
    setProfileOverlayIsOpen,
    setEditProfileOverlayIsOpen,
    setWalletDashboardOverlayIsOpen
}) {

    const { user } = useContext(AuthContext);

    // useStates
    const [editProfileIsHovered, setEditProfileIsHovered] = useState(false);

    return (
        <AccountOverlayView 
            onClickLogout={onClickLogout}
            user={user}
            editProfileIsHovered={editProfileIsHovered}
            setEditProfileIsHovered={setEditProfileIsHovered}
            setProfileOverlayIsOpen={setProfileOverlayIsOpen}
            setEditProfileOverlayIsOpen={setEditProfileOverlayIsOpen}
            setWalletDashboardOverlayIsOpen={setWalletDashboardOverlayIsOpen}
        />
    );
}