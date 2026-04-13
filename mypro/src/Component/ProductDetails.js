import { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ThemeContext } from "../Context/ThemeContext";
import api from "../Context/Api";
import axios from "axios";
import './OtherAll.css';

function ProductDetails(){
    const navigate = useNavigate();
    const { user, userId } = useContext(ThemeContext);
    const params = useParams();

    const [prod, setProduct] = useState(null);

    // redirect if not logged in
    useEffect(() => {
        if(!user){
            navigate("/login");
        }
    }, [user, navigate]);

    // fetch product
    useEffect(() => {
        axios.get(`http://localhost:8080/product/getById/${params.pid}`)
        .then((response) => setProduct(response.data))
        .catch(err => console.error(err));
    }, [params.pid]);

    const mycart = (productId) => {
        api.post(`/product/addtocart?uid=${userId}&pid=${productId}`)
        .then(() => {
            alert("Added to cart!");
        })
        .catch(err => console.error(err));
    };

    if(!prod) return <h3 style={{textAlign:"center"}}>Loading...</h3>;

    return (
        <div className="details-container">

            <div className="card-custom details-card">

                {/* 🖼️ IMAGE */}
                <div className="details-img">
                    <img src={prod.imgUrl} alt={prod.title} />
                </div>

                {/* 📦 DETAILS */}
                <div className="details-info">

                    <h2>{prod.title}</h2>

                    <p className="product-category">
                        📂 {prod.category}
                    </p>

                    {/* ⭐ DESCRIPTION (dynamic) */}
                    <p style={{marginTop:"10px", color:"#555"}}>
                        This is a premium <b>{prod.title}</b> in {prod.category} category. 
                        Designed with high quality materials and available in <b>{prod.color}</b> color. 
                        Perfect for modern lifestyle and long-lasting durability.
                    </p>

                    {/* 🎨 COLOR */}
                    <p>
                        🎨 <b>Color:</b> {prod.color}
                    </p>

                    {/* 📦 STOCK */}
                    <p>
                        📦 <b>Stock:</b> {prod.quentity} units
                    </p>

                    {/* ✅ AVAILABILITY */}
                    <p>
                        Status:{" "}
                        <span style={{
                            color: prod.avail ? "green" : "red",
                            fontWeight: "bold"
                        }}>
                            {prod.avail ? "Available" : "Out of Stock"}
                        </span>
                    </p>

                    {/* 💰 PRICE */}
                    <h3 className="details-price">₹{prod.price}</h3>

                    {/* 🛒 BUTTON */}
                    <button
                        className="btn-primary-custom"
                        onClick={() => mycart(prod.id)}
                        disabled={!prod.avail || prod.quentity === 0}
                        style={{
                            backgroundColor: (!prod.avail || prod.quentity === 0) ? "gray" : ""
                        }}
                    >
                        {prod.avail ? "🛒 Add to Cart" : "❌ Out of Stock"}
                    </button>

                </div>

            </div>
        </div>
    );
}

export default ProductDetails;