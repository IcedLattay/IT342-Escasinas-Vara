import { useContext } from "react";
import SideBarRenderer from "./SideBarRenderer";
import { SideBarViewsContext } from "../../context/SideBarViewsContext";

export default function SideBarRendererContainer() {
    
    const sideBarsContext = useContext(SideBarViewsContext);
    
    return (
        <SideBarRenderer
            sideBarsContext={sideBarsContext}
        />
    );
}