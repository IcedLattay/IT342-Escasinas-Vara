import { useContext } from "react";
import { ModalViewsContext } from "../../context/ModalViewsContext";
import ModalRenderer from "./ModalRenderer";
import { AuthContext } from "../../../security/AuthContext";


export default function ModalRendererContainer() {

    const modalsContext = useContext(ModalViewsContext);
    const { setUser } = useContext(AuthContext);

    return (
        <ModalRenderer 
            setUser={setUser}
            modalsContext={modalsContext}
        />
    );
}