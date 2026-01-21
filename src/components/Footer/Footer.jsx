import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-container">
                <div className="footer-logo">
                    <h2>Rainbow Industry</h2>
                    <p>Innovating packaging solutions for a colorful future.</p>
                </div>
                <div className="footer-links">
                    <h3>Quick Links</h3>
                    <ul>
                        <li><a href="#home">Home</a></li>
                        <li><a href="#about">About</a></li>
                        <li><a href="#products-iml">Products</a></li>
                        <li><a href="#contact">Contact</a></li>
                    </ul>
                </div>
                <div className="footer-social">
                    <h3>Follow Us</h3>

                </div>
            </div>
            <div className="footer-bottom">
                <p>&copy; {new Date().getFullYear()} Rainbow Industry. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
