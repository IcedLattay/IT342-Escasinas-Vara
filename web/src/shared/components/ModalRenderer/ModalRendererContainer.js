import { useContext } from "react";
import { ModalViewsContext } from "../../context/ModalViewsContext";
import ModalRenderer from "./ModalRenderer";


export default function ModalRendererContainer() {

    const modalsContext = useContext(ModalViewsContext);

    return (
        <ModalRenderer 
            modalsContext={modalsContext}
        />
    );
}