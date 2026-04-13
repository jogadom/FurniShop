import { useEffect, useState } from "react";
import Addproduct from "./Addproduct";
import ShowProduct from "./ShowProduct";
import api from "../Context/Api";

function Admin() {

    const [activeTab, setActiveTab] = useState("overview");

    // 🔥 States for dashboard
    const [products, setProducts] = useState([]);
    const [stats, setStats] = useState({
        total: 0,
        available: 0,
        outOfStock: 0
    });

    // 📦 Fetch products from backend
    const fetchProducts = async () => {
        try {
            const res = await api.get("/product/getP"); // all products
            const data = res.data.data || [];

            setProducts(data);

            // ✅ calculate stats
            const total = data.length;
            const available = data.filter(p => p.avail === true).length;
            const outOfStock = total - available;

            setStats({ total, available, outOfStock });

        } catch (error) {
            console.error("Error fetching products", error);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    return (
        <div className="d-flex" style={{ minHeight: "100vh", backgroundColor: "#f8f9fa" }}>

            {/* 🛠️ Sidebar */}
            <div className="bg-dark text-white p-3 shadow" style={{ width: "250px" }}>
                <h4 className="text-center fw-bold mb-4 border-bottom pb-3 text-warning">
                    ADMIN HUB
                </h4>

                <ul className="nav flex-column gap-2">
                    <li>
                        <button
                            className={`btn w-100 text-start ${activeTab === 'overview' ? 'btn-warning' : 'btn-outline-light border-0'}`}
                            onClick={() => setActiveTab("overview")}
                        >
                            📊 Dashboard
                        </button>
                    </li>

                    <li>
                        <button
                            className={`btn w-100 text-start ${activeTab === 'manage' ? 'btn-warning' : 'btn-outline-light border-0'}`}
                            onClick={() => setActiveTab("manage")}
                        >
                            📋 Inventory
                        </button>
                    </li>

                    <li>
                        <button
                            className={`btn w-100 text-start ${activeTab === 'add' ? 'btn-warning' : 'btn-outline-light border-0'}`}
                            onClick={() => setActiveTab("add")}
                        >
                            ➕ Add Product
                        </button>
                    </li>
                </ul>
            </div>

            {/* 🖥️ Main Content */}
            <div className="flex-grow-1 p-4">

                <header className="d-flex justify-content-between align-items-center mb-4">
                    <h2 className="fw-bold">{activeTab.toUpperCase()}</h2>
                    <div className="bg-white p-2 rounded shadow-sm border">
                        📅 {new Date().toLocaleDateString()}
                    </div>
                </header>

                {/* 🔥 OVERVIEW */}
                {activeTab === "overview" && (
                    <div className="row g-4">

                        {/* Total Products */}
                        <div className="col-md-4">
                            <div className="card shadow border-0 p-4 text-center">
                                <h1 className="fw-bold text-primary">{stats.total}</h1>
                                <p>Total Products</p>
                            </div>
                        </div>

                        {/* Available */}
                        <div className="col-md-4">
                            <div className="card shadow border-0 p-4 text-center">
                                <h1 className="fw-bold text-success">{stats.available}</h1>
                                <p>Available Products</p>
                            </div>
                        </div>

                        {/* Out of Stock */}
                        <div className="col-md-4">
                            <div className="card shadow border-0 p-4 text-center">
                                <h1 className="fw-bold text-danger">{stats.outOfStock}</h1>
                                <p>Out of Stock</p>
                            </div>
                        </div>

                        {/* Extra Insight */}
                        <div className="col-md-12">
                            <div className="card shadow border-0 p-4">
                                <h5>📈 Summary</h5>
                                <p>
                                    You have <b>{stats.total}</b> products in your inventory.
                                    Out of these, <b>{stats.available}</b> are available and{" "}
                                    <b>{stats.outOfStock}</b> are currently out of stock.
                                </p>
                            </div>
                        </div>

                    </div>
                )}

                {/* 📋 Manage */}
                {activeTab === "manage" && (
                    <div className="card shadow border-0">
                        <div className="card-body">
                            <ShowProduct />
                        </div>
                    </div>
                )}

                {/* ➕ Add */}
                {activeTab === "add" && (
                    <div className="col-lg-8 mx-auto">
                        <div className="card shadow border-0">
                            <div className="card-body p-5">
                                <Addproduct />
                            </div>
                        </div>
                    </div>
                )}

            </div>
        </div>
    );
}

export default Admin;