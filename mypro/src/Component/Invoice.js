import { useLocation } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "../Context/ThemeContext";

function Invoice() {
    const { state } = useLocation();
    const { user } = useContext(ThemeContext);

    // ❌ No data safety
    if (!state) {
        return (
            <h3 style={{ textAlign: "center", marginTop: "50px" }}>
                No Invoice Data Found
            </h3>
        );
    }

    // ✅ Destructure safely
    const {
        cart = [],
        total = 0,
        paymentId = "N/A",
        orderId = "N/A",
        name,
        phone,
        address
    } = state;

    // 🗓️ Date
    const date = new Date().toLocaleString();

    return (
        <div className="container mt-4">

            {/* ✅ Success Message */}
            <h2 className="text-success text-center mb-3">
                ✅ Order Placed Successfully!
            </h2>

            <hr />

            {/* 🧾 Header */}
            <div className="d-flex justify-content-between flex-wrap">
                <div>
                    <h3>🧾 Invoice</h3>
                    <p><b>Date:</b> {date}</p>
                </div>

                <div style={{ textAlign: "right" }}>
                    <p><b>Order ID:</b> {orderId}</p>
                    <p><b>Payment ID:</b> {paymentId}</p>
                </div>
            </div>

            {/* 📦 Product Table */}
            <table className="table table-bordered mt-3">
                <thead className="table-dark">
                    <tr>
                        <th>Product</th>
                        <th>Category</th>
                        <th>Qty</th>
                        <th>Price</th>
                        <th>Total</th>
                    </tr>
                </thead>

                <tbody>
                    {cart.length > 0 ? (
                        cart.map((item) => (
                            <tr key={item.id}>
                                <td>{item.product?.title}</td>
                                <td>{item.product?.category}</td>
                                <td>{item.quentity}</td>
                                <td>₹ {item.product?.price}</td>
                                <td>
                                    ₹ {item.quentity * item.product?.price}
                                </td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="5" className="text-center">
                                No Items Found
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>

            {/* 💰 Total */}
            <h4 className="text-end mt-3">
                Grand Total: ₹ {total}
            </h4>

            <hr />

            {/* 🚚 Shipping Details */}
            <h4>🚚 Shipping Details</h4>

            <p>
                <b>Name:</b>{" "}
                {name || user?.name || user?.username || "Guest User"}
            </p>

            <p>
                <b>Email:</b>{" "}
                {user?.username || "Not Available"}
            </p>

            <p>
                <b>Contact:</b>{" "}
                {phone || user?.phone || "Not Available"}
            </p>

            <p>
                <b>Address:</b>{" "}
                {address || user?.address || "Not Available"}
            </p>

            <hr />

            {/* 🖨️ Print Button */}
            <div className="text-center mt-3">
                <button
                    className="btn btn-primary"
                    onClick={() => window.print()}
                >
                    🖨️ Print Invoice
                </button>
            </div>

        </div>
    );
}

export default Invoice;