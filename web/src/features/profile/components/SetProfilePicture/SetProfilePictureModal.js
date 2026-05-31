import { useRef, useState, useCallback } from "react";
import styles from "./SetProfilePictureModal.module.css";
import ExitOverlayButton from "../../../../shared/components/ExitOverlayButton/ExitOverlayButton";

export default function ProfilePictureModal({ onExit, onSave, imageSrc: initialImageSrc }) {
    const [imageSrc, setImageSrc] = useState(initialImageSrc ?? null);
    const [scale, setScale] = useState(1);
    const [offset, setOffset] = useState({ x: 0, y: 0 });
    const isDragging = useRef(false);
    const dragStart = useRef({ x: 0, y: 0 });
    const imgRef = useRef(null);

    const cropAreaRef = useRef(null);

    const handleMouseDown = useCallback((e) => {
        if (!imageSrc) return;
        isDragging.current = true;
        dragStart.current = {
            x: e.clientX - offset.x,
            y: e.clientY - offset.y,
        };
        e.preventDefault();
    }, [imageSrc, offset]);

    const handleMouseMove = useCallback((e) => {
        if (!isDragging.current) return;
        setOffset({
            x: e.clientX - dragStart.current.x,
            y: e.clientY - dragStart.current.y,
        });
    }, []);

    const handleMouseUp = useCallback(() => {
        isDragging.current = false;
    }, []);

    const handleTouchStart = useCallback((e) => {
        if (!imageSrc) return;
        isDragging.current = true;
        dragStart.current = {
            x: e.touches[0].clientX - offset.x,
            y: e.touches[0].clientY - offset.y,
        };
    }, [imageSrc, offset]);

    const handleTouchMove = useCallback((e) => {
        if (!isDragging.current) return;
        setOffset({
            x: e.touches[0].clientX - dragStart.current.x,
            y: e.touches[0].clientY - dragStart.current.y,
        });
    }, []);

    const handleSave = () => {
        const canvas = document.createElement("canvas");
        const SIZE = 300; // output resolution in px
        canvas.width = SIZE;
        canvas.height = SIZE;
        const ctx = canvas.getContext("2d");

        // Clip canvas into a perfect circle
        ctx.beginPath();
        ctx.arc(SIZE / 2, SIZE / 2, SIZE / 2, 0, Math.PI * 2);
        ctx.clip();

        const img = imgRef.current;
        const cropEl = cropAreaRef.current;

        // Safety check: Prevent crashes if the components haven't loaded yet
        if (!img || !cropEl) return;

        const cropRect = cropEl.getBoundingClientRect();
        const cropSize = cropRect.width; // The circle container's visible size

        // How large the image is rendered inside the crop area
        const renderedW = cropSize * scale;
        const renderedH = cropSize * scale;

        // 1. Calculate how much bigger the real photo file is than the screen view
        const scaleX = img.naturalWidth / renderedW;
        const scaleY = img.naturalHeight / renderedH;

        // 2. Find the exact cutout coordinates on the real high-res photo file
        const sourceX = (cropSize / 2 - offset.x - renderedW / 2) * scaleX;
        const sourceY = (cropSize / 2 - offset.y - renderedH / 2) * scaleY;
        const sourceWidth = cropSize * scaleX;
        const sourceHeight = cropSize * scaleY;

        // 3. Draw: Cut from the real photo coordinates, paste safely at (0,0) on canvas
        ctx.drawImage(
            img,
            sourceX, sourceY, sourceWidth, sourceHeight, // What to cut out
            0, 0, SIZE, SIZE                             // Where to paste
        );

        // 4. Turn the canvas into a file package
        canvas.toBlob((blob) => {
            if (blob) {
                onSave(blob);
                onExit();
            }
        }, "image/jpeg", 0.9);
    };

    return (
        <div className={styles.overlay}>
            <ExitOverlayButton onClick={onExit} position={{ top: "1rem", right: "1rem" }} />

            <p className={styles.title}>Edit profile picture</p>

            <div
                ref={cropAreaRef}
                className={styles.cropArea}
                onMouseDown={handleMouseDown}
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                onMouseLeave={handleMouseUp}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleMouseUp}
            >
                {imageSrc ? (
                    <img
                        ref={imgRef}
                        src={imageSrc}
                        className={styles.previewImage}
                        style={{
                            transform: `translate(${offset.x}px, ${offset.y}px) scale(${scale})`,
                        }}
                        draggable={false}
                        alt="Preview"
                    />
                ) : (
                    <div className={styles.placeholder}>
                        <span>No image selected</span>
                    </div>
                )}
            </div>

            {imageSrc && (
                <p className={styles.hint}>Drag to reposition</p>
            )}

            <div className={styles.zoomRow}>
                <span className={styles.zoomIcon}>🔍</span>
                <input
                    type="range"
                    min="0.5"
                    max="3"
                    step="0.01"
                    value={scale}
                    onChange={(e) => setScale(parseFloat(e.target.value))}
                    className={styles.zoomSlider}
                    aria-label="Zoom"
                />
                <span className={styles.zoomValue}>{scale.toFixed(1)}×</span>
            </div>

            <div className={styles.actions}>
                <button className={styles.cancelButton} onClick={onExit}>Cancel</button>
                <button
                    className={styles.saveButton}
                    onClick={handleSave}
                    disabled={!imageSrc}
                >
                    Save photo
                </button>
            </div>
        </div>
    );
}