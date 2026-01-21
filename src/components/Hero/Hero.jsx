import React from 'react';
import './Hero.css';

const Hero = () => {
    return (
        <section id="home" className="hero-section">
            <div className="container hero-container">
                <div className="hero-content" data-aos="fade-right">
                    <h1 className="hero-title">
                        Exceptional Quality <br />
                        <span className="highlight">Plastic Solutions</span>
                    </h1>
                    <p className="hero-subtitle" data-aos="fade-up" data-aos-delay="200">
                        Leading manufacturer of IML containers, food packaging, and sanitary products.
                        Rainbow Industry brings vibrant innovation to everyday essentials.
                    </p>
                    <div className="hero-cta" data-aos="fade-up" data-aos-delay="400">
                        <a href="#products-iml" className="btn btn-primary">View Products</a>
                        <a href="#contact" className="btn btn-secondary">Contact Us</a>
                    </div>
                </div>
                <div className="hero-image-wrapper" data-aos="fade-left" data-aos-duration="1500">
                    {/* Using the generated hero image as a side graphic or background */}
                    <img src="/hero_new.svg" alt="Rainbow Industry Abstract" className="hero-img floating" />
                </div>
            </div>
            <div className="hero-shape"></div>
        </section>
    );
};

export default Hero;
