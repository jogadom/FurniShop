import { Link } from "react-router-dom";
import './OtherAll.css';

function Product({prod}){
    return (
        <div className="card-custom product-card">

            <div className="product-img">
                <img src={prod.imgUrl} alt={prod.title} />
            </div>

            <div className="product-info">
                <h5 className="product-title">{prod.title}</h5>

                <p className="product-category">{prod.category}</p>

                <p className="product-price">₹{prod.price}</p>

                <Link to={`/product/${prod.id}`} className="btn-primary-custom">
                    View Details
                </Link>
            </div>

        </div>
    );
}

export default Product;