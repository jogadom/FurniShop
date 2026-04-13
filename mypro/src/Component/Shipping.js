import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";

function Shipping(){

    const navigate = useNavigate();
    const { state } = useLocation(); // get cart data

    const [form, setForm] = useState({
        name: "",
        phone: "",
        address: "",
        city: "",
        pincode: ""
    });

    const handleChange = (e)=>{
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = (e)=>{
        e.preventDefault();

        // go to payment (Cart page or directly trigger)
        navigate("/cart", {
            state: {
                shipping: form,
                cart: state?.cart,
                total: state?.total
            }
        });
    };

    return(
        <div className="container mt-4">

            <h3>🚚 Shipping Details</h3>

            <form onSubmit={handleSubmit}>

                <input className="form-control mt-2"
                    name="name"
                    placeholder="Full Name"
                    onChange={handleChange}
                    required
                />

                <input className="form-control mt-2"
                    name="phone"
                    placeholder="Phone Number"
                    onChange={handleChange}
                    required
                />

                <input className="form-control mt-2"
                    name="address"
                    placeholder="Address"
                    onChange={handleChange}
                    required
                />

                <input className="form-control mt-2"
                    name="city"
                    placeholder="City"
                    onChange={handleChange}
                    required
                />

                <input className="form-control mt-2"
                    name="pincode"
                    placeholder="Pincode"
                    onChange={handleChange}
                    required
                />

                <button className="btn btn-primary mt-3">
                    Proceed to Payment
                </button>

            </form>
        </div>
    );
}

export default Shipping;