import { useContext, useState } from "react";
import { ThemeContext } from "../Context/ThemeContext";
import Product from "./Product";
import './OtherAll.css';
function Home(){

    const {product,msg,setUrl,searchName}= useContext(ThemeContext);
    console.log(product);
    console.log(msg);

    const[keyword,setkeyword]=useState('');
    console.log(keyword);

    const onsubmitHandler = (event)=>{
        event.preventDefault();
        searchName(keyword)
    }

    const onchangeHandler =(event)=>{
        setkeyword(event.target.value)
    }

    return(
        <>
        <div className="home-page">

            {/* 🔥 Hero Section */}
            <div className="hero-section">
                <h1>🪑 Discover Premium Furniture</h1>
                <p>Upgrade your home with modern & stylish designs</p>

                <form className="search-box" onSubmit={onsubmitHandler}>
                    <input
                        type="text"
                        placeholder="Search furniture..."
                        value={keyword}
                        onChange={onchangeHandler}
                    />
                    <button type="submit">Search</button>
                </form>
            </div>

            {/* 🔥 Category Filter */}
            <div className="category-bar">
                <button onClick={() => setUrl('http://localhost:8080/product/getAll')}>
                    All
                </button>
                <button onClick={() => setUrl('http://localhost:8080/product/availBCat?category=Sofa')}>
                    Sofa
                </button>
                <button onClick={() => setUrl('http://localhost:8080/product/availBCat?category=Chair')}>
                    Chair
                </button>
                <button onClick={() => setUrl('http://localhost:8080/product/availBCat?category=Table')}>
                    Table
                </button>
                <button onClick={() => setUrl('http://localhost:8080/product/availBCat?category=Bed')}>
                    Bed
                </button>

            </div>

            {/* 🔥 Product Grid */}
            <div className="product-grid">
                {
                    product && product.length > 0 ? (
                        product.map((p, ind) => (
                            <Product prod={p} key={ind} />
                        ))
                    ) : (
                        <p className="no-data">{msg || "No products found"}</p>
                    )
                }
            </div>

        </div>
        
        </>
    )
}

export default Home;