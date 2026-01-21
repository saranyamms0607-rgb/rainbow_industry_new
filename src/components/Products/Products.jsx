import React from 'react';
import { Link } from 'react-router-dom';
import './Products.css';

const ProductCard = ({ title, description, image, id, linkId }) => (
    <div id={id} className="product-card">
        <div className="product-image-container">
            <img src={image} alt={title} className="product-image" />
        </div>
        <div className="product-info">
            <h3 className="product-title">{title}</h3>
            <p className="product-desc">{description}</p>
            <Link to={`/products/${linkId}`} className="btn-product">View Details</Link>
        </div>
    </div>
);

const Products = () => {
    const products = [
        {
            id: 'products-iml',
            linkId: 'iml',
            title: 'IML Container',
            description: 'High-quality In-Mould Labeling containers offering superior durability and vibrant branding options.',
            image: '/iml_container.svg'
        },
        {
            id: 'products-food',
            linkId: 'food',
            title: 'Food Container',
            description: 'Safe, BPA-free food storage solutions designed for freshness and convenience.',
            image: '/food_container.svg'
        },
        {
            id: 'products-sanitary',
            linkId: 'sanitary',
            title: 'Sanitary Brush',
            description: 'Ergonomically designed sanitary brushes with durable bristles and sleek stands.',
            image: '/sanitary_brush.svg'
        }
    ];

    return (
        <section className="products-section">
            <div className="container">
                <h2 className="section-title">Our Products</h2>
                <div className="products-grid">
                    {products.map((product, index) => (
                        <ProductCard key={index} {...product} />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Products;
