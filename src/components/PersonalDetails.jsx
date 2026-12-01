export default function PersonalDetails({data}) {
    if(!data) {
        return <></>
    }
    return (
        <>
            <h1>{data.name}</h1>

            <address>
                <a href={`mailto:${data.email}`}>{data.email}</a>
                <a href={`tel:${data.phoneNumber}`}>{data.phoneNumber}</a>
                <span>{data.address}</span>
            </address>
        </>
    )
}