export default function UserContactInfo({name, email, phoneNumber, address}) {
    return (
        <>
            <h1>{name}</h1>

            <address>
                <a href={`mailto:${email}`}>{email}</a>
                <a href={`tel:${phoneNumber}`}>{phoneNumber}</a>
                <span>{address}</span>
            </address>
        </>
    )
}