
import { useEffect, useState } from "react";
import api from "../Context/Api";
import './Admin.css';

function ShowProduct() {
    const [products, setProducts] = useState([]);
    const [editProduct, setEditProduct] = useState(null);

    useEffect(() => {
        getProducts();
        const interval = setInterval(getProducts, 10000); // 10s is better for performance
        return () => clearInterval(interval);
    }, []);

    const getProducts = () => {
        api.get("/product/getP")
            .then(res => setProducts(res.data.data || []))
            .catch(err => console.error("Error fetching products:", err));
    };

    const handleDelete = (id) => {
        if (window.confirm("🗑️ Permanently remove this item from inventory?")) {
            api.delete(`/product/delete/${id}`)
                .then(() => {
                    getProducts();
                })
                .catch(err => console.error("Delete failed:", err));
        }
    };

    const handleUpdate = (event) => {
        event.preventDefault();
        api.put(`/product/editPro/${editProduct.id}`, editProduct)
            .then(() => {
                alert("✅ Inventory Updated");
                setEditProduct(null);
                getProducts();
            });
    };

    return (
        <div className="inventory-section animate__animated animate__fadeIn">
            <div className="table-responsive">
                <table className="admin-table">
                    <thead>
                        <tr>
                            <th>Product Details</th>
                            <th>Category</th>
                            <th>Price</th>
                            <th>Stock</th>
                            <th>Status</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map((p) => (
                            <tr key={p.id}>
                                <td className="product-cell">
                                    <img src={p.imgUrl} alt={p.title} className="table-img" />
                                    <span className="fw-bold ms-2">{p.title}</span>
                                </td>
                                <td><span className="badge-category">{p.category}</span></td>
                                <td className="fw-bold text-dark">₹{p.price}</td>
                                <td>{p.quentity} Units</td>
                                <td>
                                    <span className={`status-pill ${p.avail ? 'in-stock' : 'out-stock'}`}>
                                        {p.avail ? "Available" : "Out of Stock"}
                                    </span>
                                </td>
                                <td>
                                    <div className="action-btns">
                                        <button className="btn-edit-sm" onClick={() => setEditProduct(p)}>Edit</button>
                                        <button className="btn-delete-sm" onClick={() => handleDelete(p.id)}>Delete</button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* 🛠️ Modern Edit Overlay (Modal Style) */}
            {editProduct && (
                <div className="edit-overlay">
                    <div className="edit-modal shadow-lg animate__animated animate__zoomIn">
                        <div className="modal-header">
                            <h5>Edit Inventory Item</h5>
                            <button className="close-btn" onClick={() => setEditProduct(null)}>×</button>
                        </div>
                        <form onSubmit={handleUpdate} className="rich-form p-3">
                            <div className="input-field">
                                    <label>Image URL</label>
                                    <input 
                                        value={editProduct.imgUrl || ""} 
                                        onChange={(e)=>setEditProduct({
                                            ...editProduct,
                                            imgUrl: e.target.value
                                        })}
                                    />
                                </div>{editProduct.imgUrl && (
                                    <div style={{textAlign:"center", marginBottom:"10px"}}>
                                        <img 
                                            src={editProduct.imgUrl} 
                                            alt="preview"
                                            style={{width:"100px", borderRadius:"10px"}}
                                        />
                                    </div>
                                )}
                            
                            <div className="input-field">
                                <label>Title</label>
                                <input value={editProduct.title} onChange={(e) => setEditProduct({...editProduct, title: e.target.value})} />
                            </div>
                            <div className="row">
                                <div className="col-6 input-field">
                                    <label>Price</label>
                                    <input type="number" value={editProduct.price} onChange={(e) => setEditProduct({...editProduct, price: e.target.value})} />
                                </div>
                                <div className="col-6 input-field">
                                    <label>Quantity</label>
                                    <input type="number" value={editProduct.quentity} onChange={(e) => setEditProduct({...editProduct, quentity: e.target.value})} />
                                </div>
                            </div>
                            <div className="input-field">
                                <label>Availability</label>
                                <select value={editProduct.avail} onChange={(e) => setEditProduct({...editProduct, avail: e.target.value === "true"})}>
                                    <option value="true">Available</option>
                                    <option value="false">Out of Stock</option>
                                </select>
                            </div>
                            <button type="submit" className="btn-submit w-100 mt-3">Update Product</button>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
}

export default ShowProduct;