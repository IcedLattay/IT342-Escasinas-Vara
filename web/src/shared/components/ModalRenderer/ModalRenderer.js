import PayInstallmentModalContainer from "../../../features/loans/components/PayInstallmentModal/PayInstallmentModalContainer";
import Modal from "../overlays/Modal";
import ReceiptOverlay from "../../../features/wallet/components/ReceiptOverlay/ReceiptOverlay"; 
import AnchoredOverlay from "../overlays/AnchoredOverlay";
import AccountOverlayContainer from "../../../features/profile/components/AccountOverlay/AccountOverlayContainer";
import EditProfileOverlay from "../../../features/profile/components/EditProfileOverlay/EditProfileOverlay";
import SetProfilePictureModal from "../../../features/profile/components/SetProfilePicture/SetProfilePictureModal";
import { uploadUserPhoto } from "../../../features/profile/api/UserService";
import WalletModalRendererContainer from "../../../features/wallet/components/WalletModals/WalletModalsRendererContainer";

export default function ModalRenderer({
    setUser,
    modalsContext
}) {

    
    console.log("3. imageSrc passed to modal:", modalsContext.profilePictureModal.imageSrc);            

    return (
        <>
            <WalletModalRendererContainer />
            
            <Modal
                isOpen={modalsContext.payLoanModal.isOpen}
                onClose={() => modalsContext.payLoanModal.setIsOpen(false)}
                modalLevel={21}
            >
                <PayInstallmentModalContainer />
            </Modal>

            <Modal
                isOpen={modalsContext.receiptModal.isOpen}
                onClose={() => modalsContext.receiptModal.setIsOpen(false)}
                modalLevel={22}
            >
                <ReceiptOverlay
                    transaction={modalsContext.receiptModal.transactionDetails}
                    onExit={() => modalsContext.receiptModal.setIsOpen(false)}
                />
            </Modal>

            <Modal
                isOpen={modalsContext.editProfileModal.isOpen}
                onClose={() => modalsContext.editProfileModal.setIsOpen(false)}
                modalLevel={21}
            >
                <EditProfileOverlay 
                    onExit={() => modalsContext.editProfileModal.setIsOpen(false)}
                />
            </Modal>

            
            <Modal
                isOpen={modalsContext.profilePictureModal.isOpen}
                onClose={modalsContext.profilePictureModal.close}
                modalLevel={22}
            >
                <SetProfilePictureModal
                    imageSrc={modalsContext.profilePictureModal.imageSrc}
                    onExit={modalsContext.profilePictureModal.close}
                    onSave={async (blob) => {
                        const formData = new FormData();
                        formData.append("file", blob, "profile.jpg"); 
                    
                        try {
                            const res = await uploadUserPhoto(formData);
                    
                            const apiResponse = res.data; 
                    
                            if (apiResponse.success) {
                                const newPhotoUrl = apiResponse.data.photoUrl;
                                console.log("New photo URL saved:", newPhotoUrl);
                                
                                setUser(prev => {
                                    return {
                                        ...prev,
                                        photoUrl: newPhotoUrl
                                    };
                                });
                                
                                modalsContext.profilePictureModal.close();
                            }
                    
                        } catch (err) {
                            if (err.response && err.response.data) {
                                console.error("Backend Error:", err.response.data.error.message);
                            } else {
                                console.error("Network connection error:", err.message);
                            }
                        }
                    }}
                />
            </Modal>
        </>
    );
}