import { createContext, useState } from "react";
import MessageOverlay from "../components/overlays/MessageOverlay";


export const MessageOverlayContext = createContext();

export function MessageOverlayProvider({children}) {
    const [isOpen, setIsOpen] = useState(false);
    const [message, setMessage] = useState("");
    const [timeVisible, setTimeVisible] = useState(null);

    return (
        <MessageOverlayContext.Provider value={{ 
            isOpen, 
            setIsOpen, 
            message, 
            setMessage,
            timeVisible,
            setTimeVisible
        }}>
            {children}

            {isOpen && (
                <MessageOverlay 
                    message={message}
                    openState={{ isOpen, setIsOpen }}
                    timeVisible={timeVisible}
                />
            )}
        </MessageOverlayContext.Provider>
    );
}
