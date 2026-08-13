import {useState} from 'react';
function Course(props) {
    const [purchased,setpurchased]=useState(false)
    const [discount,setdiscount]=useState(props.price)

    function buynow(amt){
        setdiscount(discount-amt)
        
        
        setpurchased(true)

    }
    return (
        <div className="card">
            <img src={props.image} alt={props.name} />
            <h2>{props.name}</h2>
            <p>{discount}</p>
            <button onClick={() => buynow(20)}>Discount</button>
            <p>{purchased ? "Already purchased":"Buy it Now"}</p>
            <button onClick={() => props.delete(props.id)}>Delete</button>
        </div>
    );
}

export default Course;