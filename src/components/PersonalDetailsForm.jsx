import { useState } from "react"

export default function PersonalDetailsForm({ onFormSubmit }) {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [address, setAddress] = useState('');
    const [previousData, setPreviousData] = useState('');
    
    const handleSubmit = (e) => {
        e.preventDefault();
        onFormSubmit({name, email, phoneNumber, address});
        setPreviousData({name, email, phoneNumber, address})
        setName('');
        setEmail('');
        setPhoneNumber('');
        setAddress('');
    }
    const handleEdit = (e) => {
        e.preventDefault();
        if(previousData) {
            setName(previousData.name);
            setEmail(previousData.email);
            setPhoneNumber(previousData.phoneNumber);
            setAddress(previousData.address);
        }
    }

    return(
        <>
        <h2>Personal Details</h2>

        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor="name">Full Name:</label>
                <input id="name" value={name} type="text" onChange={(e) =>setName(e.target.value)}></input>
            </div>
            <div>
                <label htmlFor="email">Email:</label>
                <input id="email" value={email} type-="email" onChange={(e) => setEmail(e.target.value)}></input>
            </div>
            <div>
                <label htmlFor="phone-number">Phone Number:</label>
                <input id="phone-number" value={phoneNumber} type="tel" onChange={(e) => setPhoneNumber(e.target.value)}></input>
            </div>
            <div>
                <label htmlFor="address">Address:</label>
                <input id="address" value={address} type="text" onChange={(e) => setAddress(e.target.value)}></input>
            </div>

            <button type="button" onClick={handleEdit}>Edit</button>
            <button type="submit">Save</button>
        </form>
        </>
    )
}