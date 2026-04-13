import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../Context/Api"; // Fixed the import style for cleaner code
// import './AddProduct.css'; // New high-end CSS file
import './Admin.css';

function Addproduct() {
    const navigate = useNavigate();
    const [product, setProduct] = useState({
        title: "",
        category: "",
        color: "",
        imgUrl: "", // Match the name in your handleChange
        price: "",
        quentity: "",
        avail: true  
    });

    const handleChange = (e) => {
        setProduct({
            ...product,
            [e.target.name]: e.target.value
        });
    } 

    const handleSubmit = (e) => {
        e.preventDefault();
        api.post("/product/savep", product)
            .then(res => {
                alert("✨ Product Integrated Successfully!");
                navigate("/admin");
            })
            .catch(err => {
                console.log(err);
                alert("Error adding product. Check console.");
            });
    }

    return (
        <div className="add-product-container animate__animated animate__fadeIn">
            <div className="form-card shadow-lg">
                <div className="form-header">
                    <h3>Inventory Entry</h3>
                    <p className="text-muted">Register a new premium furniture piece to the collection</p>
                </div>

                <form onSubmit={handleSubmit} className="rich-form">
                    <div className="form-grid">
                        {/* Title - Full Width */}
                        <div className="input-field full">
                            <label>Product Title</label>
                            <input name="title" placeholder="e.g. Italian Leather Sofa" onChange={handleChange} required />
                        </div>

                        {/* Category & Color */}
                        <div className="input-field">
                            <label>Category</label>
                            <select name="category" onChange={handleChange} required>
                                <option value="">Select Category</option>
                                <option value="Sofa">Sofa</option>
                                <option value="Chair">Chair</option>
                                <option value="Table">Table</option>
                                <option value="Bed">Bed</option>
                            </select>
                        </div>
                        <div className="input-field">
                            <label>Finish/Color</label>
                            <input name="color" placeholder="e.g. Walnut Brown" onChange={handleChange} />
                        </div>

                        {/* Image URL */}
                        <div className="input-field full">
                            <label>Product High-Res Image URL</label>
                            <input name="imgUrl" placeholder="https://..." onChange={handleChange} required />
                        </div>

                        {/* Price & Quantity */}
                        <div className="input-field">
                            <label>Price (₹)</label>
                            <input name="price" type="number" placeholder="0.00" onChange={handleChange} required />
                        </div>
                        <div className="input-field">
                            <label>Stock Quantity</label>
                            <input name="quentity" type="number" placeholder="Available units" onChange={handleChange} required />
                        </div>
                    </div>

                    <div className="form-actions">
                        <button type="button" className="btn-secondary" onClick={() => navigate("/admin")}>Cancel</button>
                        <button type="submit" className="btn-submit">Publish Product</button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default Addproduct;