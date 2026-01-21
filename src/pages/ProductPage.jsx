import React, { useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import './ProductPage.css';

const productsData = {
    'iml': {
        title: 'IML Container',
        image: '/iml_container.svg',
        description: 'Our In-Mould Labeling (IML) containers represent the pinnacle of packaging technology. The label is integrated into the container wall during the molding process, resulting in a seamless, durable, and photographically high-quality finish.',
        features: [
            'Scratch and humidity resistant labels',
            'High-resolution graphics for superior branding',
            'Eco-friendly: Container and label are the same material',
            'Microwave and dishwasher safe options available'
        ],
        usage: 'Perfect for ice cream, yogurt, spreads, and premium food products.',
        color: '#2204FF'
    },
    'food': {
        title: 'Food Container',
        image: '/food_container.svg',
        description: 'Keep your food fresh and organized with our premium range of plastic food containers. Designed for modern kitchens, these containers are airtight, leak-proof, and stackable.',
        features: [
            'BPA-free high-quality plastic',
            'Airtight silicone seal locks in freshness',
            'Modular stacking system saves space',
            'Transparent design for easy visibility'
        ],
        usage: 'Ideal for meal prep, leftovers, pantry storage, and lunch boxes.',
        color: '#FE0001'
    },
    'sanitary': {
        title: 'Sanitary Brush',
        image: '/sanitary_brush.svg',
        description: 'Elevate your bathroom hygiene with our ergonomically designed sanitary brushes. Combining functionality with sleek design, these brushes reach every corner while looking elegant in your space.',
        features: [
            'Durable bristles for effective cleaning',
            'Ventilated holder prevents bacteria growth',
            'Ergonomic non-slip handle',
            'Modern, minimalist aesthetic'
        ],
        usage: 'Essential for residential and commercial bathrooms.',
        color: '#2204FF'
    }
};

const ProductPage = () => {
    const { id } = useParams();
    const product = productsData[id];

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [id]);

    if (!product) {
        return <div className="container product-not-found">Product not found</div>;
    }

    return (
        <div className="product-page">
            <div className="container">
                <div className="back-link">
                    <Link to="/">&larr; Back to Home</Link>
                </div>
                <div className="product-detail-wrapper">
                    <div className="product-detail-image">
                        <div className="image-bg" style={{ backgroundColor: `${product.color}20` }}></div>
                        {/* Filter hack to differentiate images if they are the same file */}
                        <img
                            src={product.image}
                            alt={product.title}
                            className={`detail-img slide-in-left ${id}`}
                        />
                    </div>
                    <div className="product-detail-info fade-in">
                        <h1 className="detail-title">{product.title}</h1>
                        <div className="detail-line" style={{ background: `linear-gradient(90deg, ${product.color}, transparent)` }}></div>
                        <p className="detail-desc">{product.description}</p>

                        <div className="detail-section">
                            <h3>Key Features</h3>
                            <ul className="features-list">
                                {product.features.map((feature, index) => (
                                    <li key={index} style={{ borderLeftColor: product.color }}>{feature}</li>
                                ))}
                            </ul>
                        </div>

                        <div className="detail-section">
                            <h3>Best For</h3>
                            <p className="usage-text">{product.usage}</p>
                        </div>

                        <div className="detail-actions">
                            <Link to="/#contact" className="btn-enquire" style={{ backgroundColor: product.color }}>
                                Enquire Now
                            </Link>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProductPage;
