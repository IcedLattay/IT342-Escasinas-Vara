import styles from "./EditProfileOverlay.module.css";
import ExitOverlayButton from "../../../../shared/components/ExitOverlayButton/ExitOverlayButton";
import { useContext, useRef } from "react";
import { AuthContext } from "../../../../security/AuthContext";
import { ModalViewsContext } from "../../../../shared/context/ModalViewsContext";

export default function EditProfileOverlay({ onExit }) {
    const { user } = useContext(AuthContext);
    const modalsContext = useContext(ModalViewsContext);
    const fileInputRef = useRef(null);

    const handleEditClick = () => {
        fileInputRef.current?.click();
    };

    const handleFileChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;
        const url = URL.createObjectURL(file);
        console.log("1. url created:", url); // add this
        modalsContext.profilePictureModal.open(url);
        // reset so selecting the same file again still triggers onChange
        e.target.value = "";
    };

    return (
        <div className={styles.overlay}>
            <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                style={{ display: "none" }}
                onChange={handleFileChange}
            />    

            <div className={styles.top}>
                <div className={styles.editProfileButton}>
                    <img 
                        src={user.photoUrl}
                        style={{
                            objectFit: "cover",
                            width: "7rem",
                            height: "7rem",
                            borderRadius: "100rem"
                        }}
                    />
                </div>

                <p className={styles.changePhotoButton} onClick={handleEditClick}>Edit</p>
            </div>

            <div className={styles.content} style={{ width: "23rem" }}>

                <div className={styles.editSection}>
                    <p className={styles.headerLabel}>Name</p>
                    <p className={styles.text}>
                        { user ? `${user.firstname} ${user.lastname}` : "No name available" }
                    </p>
                    <p className={styles.editButton}>Change name</p>
                </div>

                <div className={styles.editSection}>
                    <p className={styles.headerLabel}>Email</p>
                    <p className={styles.text}>
                        { user ? user.email : "No email available" }
                    </p>
                    { user.authProvider === "GOOGLE" ? 
                    <p style={{marginLeft: ".5rem", color: "#6b6b6b"}}>Managed by Google</p>
                    :
                    <p className={styles.editButton}>Change email</p>
                    }
                </div>

                <div className={styles.middle} style={{ margin: ".5rem 0", borderBottom: "1px solid #C3C3C3" }}/>

                <div className={styles.editSection}>
                    <p className={styles.headerLabel}>Language</p>
                    <p className={styles.text}>English</p>
                    <p className={styles.editButton}>Change language</p>
                </div>

            </div>

            <ExitOverlayButton 
                onClick={onExit} 
                position={{
                    top: "1rem",
                    right: "1rem"
                }}
            />
        </div>
    );
}