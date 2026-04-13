import './OtherAll.css';

function About() {
    return (
        <div className="about-page">

            {/* 🔥 Title */}
            <h1 className="about-title">About FurniShop 🪑</h1>

            {/* 🔥 Description */}
            <p className="about-text">
                FurniShop is a modern furniture platform where you can explore 
                high-quality and stylish furniture for your home and office.
            </p>

            {/* 🔥 Features */}
            <div className="about-features">

                <div className="feature-card">
                    <h4>🛋️ Premium Quality</h4>
                    <p>We provide durable and elegant furniture.</p>
                </div>

                <div className="feature-card">
                    <h4>🚚 Fast Delivery</h4>
                    <p>Quick and reliable delivery at your doorstep.</p>
                </div>

                <div className="feature-card">
                    <h4>💰 Affordable Prices</h4>
                    <p>Best prices without compromising quality.</p>
                </div>

            </div>

        </div>
    );
}

export default About;