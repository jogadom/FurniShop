import { useContext, useEffect, useState } from "react";
import { ThemeContext } from "../Context/ThemeContext";
import { useNavigate } from "react-router-dom";
import api from "../Context/Api";

function Cart(){
    const {user,userId}=useContext(ThemeContext);
    const navigate=useNavigate();
    const [product,setProduct]=useState([]);

    const [shipping, setShipping] = useState({
    name: "",
    phone: "",
    address: ""
});

const handleShippingChange = (e) => {
    const { name, value } = e.target;
    setShipping((prev) => ({
        ...prev,
        [name]: value
    }));
};
    // redirect if not logged in
    useEffect(()=>{
        if(!user){
            navigate("/login");
        }
    },[user,navigate]);

    // fetch cart
    const fetchCart = ()=>{
        api.get(`/product/showCart?id=${userId}`)
        .then((res)=>{
            console.log("CART DATA:", res.data);
            setProduct(res.data);
        })
        .catch((err)=>console.error(err));
    };

    useEffect(()=>{
        if(userId){
            fetchCart();
        }
    },[userId]);

    // increase qty
 const incrementQty = async (index) => {
    try {
        const item = product[index];

        // Debug logs (very useful)
        console.log("Cart Qty:", item.quentity);
        console.log("Product Stock:", item.product.quentity);

        // Check stock limit
        if (item.quentity >= item.product.quentity) {
            alert("Stock limit reached ❌");
            return;
        }

        const newQty = item.quentity + 1;

        // Call backend API
        await api.put(`/product/updateQty/${item.id}?qty=${newQty}`);

        // Refresh cart from DB
        fetchCart();

    } catch (error) {
        console.error("Increment Error:", error);
        alert("Failed to update quantity");
    }
};

    // decrease qty
    const decrementQty = async (index) => {
    const item = product[index];

    if(item.quentity > 1){
        const newQty = item.quentity - 1;

        await api.put(`/product/updateQty/${item.id}?qty=${newQty}`);
        fetchCart();
    }
};

    // ✅ FIXED TOTAL CALCULATION
    const gerandTotal = product.reduce(
        (sum, item) => {
            const qty = Number(item.quentity) || 0;
            const price = Number(item.product?.price) || 0;
            return sum + qty * price;
        },
        0
    );

    // Razorpay
   const createOr = async () => {

    // ✅ validation
    if (!shipping.name || !shipping.phone || !shipping.address) {
        alert("Please fill shipping details ❌");
        return;
    }

    try {
        const { data } = await api.post("/product/create-order", {
            total: gerandTotal
        });

        const options = {
            key: "rzp_test_SNuiIgaYhV8DPV",
            amount: data.amount,
            currency: data.currency,
            name: "EStore",
            description: "Test Transaction",
            order_id: data.id,

            handler: async function (response) {
                alert("Payment Successful ✅");

                const currentCart = product;

                await deleteCart(userId);
                setProduct([]);

                // ✅ PASS SHIPPING DATA HERE
                navigate("/invoice", {
                    state: {
                        cart: currentCart,
                        total: gerandTotal,
                        paymentId: response.razorpay_payment_id,
                        orderId: response.razorpay_order_id,
                        name: shipping.name,
                        phone: shipping.phone,
                        address: shipping.address
                    }
                });
            },

            prefill: {
                name: shipping.name,
                contact: shipping.phone
            },

            theme: { color: "#3399cc" }
        };

        const rzp = new window.Razorpay(options);
        rzp.open();

    } catch (err) {
        console.error(err);
        alert("Payment initiation failed");
    }
};

    const deleteItem = async(itemId)=>{
        try{
            const res=await api.delete(`/product/deleteItem/${itemId}`);
            alert(res.data.message);

            setProduct(prev =>
                prev.filter(item=>item.id!==itemId)
            );

        }catch(error){
            console.error(error);
            alert("Failed to Remove Item ");
        }
    };

    const deleteCart = async(userId)=>{
        try{
            await api.delete(`/product/deleteCart/${userId}`);
            setProduct([]);
        }catch(error){
            console.error(error);
        }
    };

    return (
        <>
        <div className="container mt-4">

            <h3>🛒 Your Cart</h3>

            <table className="table table-hover mt-3">
                <thead className="table-dark">
                    <tr>
                        <th>Id</th>
                        <th>Product</th>
                        <th>Category</th>
                        <th>Qty</th>
                        <th>Price</th>
                        <th>Update</th>
                        <th>Total</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>
                    {product.map((d,ind)=>{

                        const qty = Number(d.quentity) || 0;
                        const price = Number(d.product?.price) || 0;
                        const total = qty * price;

                        return(
                            <tr key={d.id}>
                                <td>{d.id}</td>
                                <td>{d.product.title}</td>
                                <td>{d.product.category}</td>

                                <td>{qty}</td>

                                <td>₹{price}</td>

                                <td>
                                    <button
                                        onClick={()=>decrementQty(ind)}
                                        className="btn btn-success btn-sm"
                                    >-</button>

                                    <span style={{margin:"0 10px"}}>
                                        {qty}
                                    </span>

                                    <button
                                        onClick={()=>incrementQty(ind)}
                                        className="btn btn-success btn-sm"
                                    >+</button>
                                </td>

                                <td>₹{total}</td>

                                <td>
                                    <button 
                                        className="btn btn-danger btn-sm"
                                        onClick={()=>deleteItem(d.id)}
                                    >
                                        Remove
                                    </button>
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>

            <h4 className="mt-3">
                Grand Total : ₹ {gerandTotal}
            </h4>

            <button 
                className="btn btn-primary mt-2"
                onClick={createOr}
            >
                CheckOut
            </button>

            <br /><br />
<h4 className="mt-4">🚚 Shipping Details</h4>

<div className="row mt-3">

    <div className="col-md-4">
        <input
            type="text"
            name="name"
            placeholder="Enter Name"
            className="form-control"
            value={shipping.name}
            onChange={handleShippingChange}
        />
    </div>

    <div className="col-md-4">
        <input
            type="text"
            name="phone"
            placeholder="Enter Phone"
            className="form-control"
            value={shipping.phone}
            onChange={handleShippingChange}
        />
    </div>

    <div className="col-md-4">
        <input
            type="text"
            name="address"
            placeholder="Enter Address"
            className="form-control"
            value={shipping.address}
            onChange={handleShippingChange}
        />
    </div>

</div>

        </div>
        </>
    );
}

export default Cart;