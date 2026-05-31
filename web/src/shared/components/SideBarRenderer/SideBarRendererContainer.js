import { useContext } from "react";
import SideBarRenderer from "./SideBarRenderer";
import { SideBarViewsContext } from "../../context/SideBarViewsContext";
import { ModalViewsContext } from "../../context/ModalViewsContext";

export default function SideBarRendererContainer() {
    
    const sideBarsContext = useContext(SideBarViewsContext);
    const modalsContext = useContext(ModalViewsContext);

    return (
        <SideBarRenderer
            sideBarsContext={sideBarsContext}
            modalsContext={modalsContext}
        />
    );
}