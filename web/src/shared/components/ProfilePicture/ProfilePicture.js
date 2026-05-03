
export default function ProfilePicture({
    sizeInRem,
    photoURL="https://i.pinimg.com/736x/a4/2a/57/a42a571ae6268294ff6931e6b41d06cf.jpg"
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