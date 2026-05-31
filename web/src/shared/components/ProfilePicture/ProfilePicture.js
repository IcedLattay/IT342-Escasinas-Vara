
export default function ProfilePicture({
    sizeInRem,
    photoURL
}) {
    return (
        <div
            style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                borderRadius: "100rem",
                overflow: "hidden",
            }}
        >

            <img 
                src={photoURL}
                style={{
                    objectFit: "cover",
                    width: `${sizeInRem}rem`,
                    height: `${sizeInRem}rem`,
                }}
            />

        </div>
    );
}