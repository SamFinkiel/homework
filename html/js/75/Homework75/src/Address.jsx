export default function Address({addressNumProp,streetProp,cityProp,stateProp,zipProp}) {
    const add = {
        addressNum: '1204',
        street: '9th Ave',
        city: 'Brooklyn',
        state: 'NY',
        zip: '11250'
    }

    return (
        <>
            <h3>Your shipping address is:</h3>
            <p>{add.addressNum} {add.street}, {add.city} {add.state}, {add.zip}</p>
            <h3>Your second shipping address is:</h3>
            <p>{addressNumProp} {streetProp}, {cityProp} {stateProp}, {zipProp}</p>
        </>
    )
}