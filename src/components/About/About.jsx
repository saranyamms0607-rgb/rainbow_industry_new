import React, { useEffect, useRef, useState } from 'react';
import './About.css';

const About = () => {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                    observer.unobserve(entry.target);
                }
            },
            { threshold: 0.3 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => {
            if (sectionRef.current) observer.unobserve(sectionRef.current);
        };
    }, []);

    return (
        <section id="about" className="about-section" ref={sectionRef}>
            <div className="container">
                <h2 className={`section-title ${isVisible ? 'fade-in-up' : 'hidden'}`}>About Us</h2>
                <div className="about-content">
                    <div className={`about-text ${isVisible ? 'slide-in-left' : 'hidden'}`}>
                        <h3>Innovating Plastic Manufacturing</h3>
                        <p>
                            Rainbow Industry has been at the forefront of the plastic manufacturing industry,
                            delivering high-quality solutions for various sectors. We specialize in precision
                            engineering and sustainable practices.
                        </p>
                        <p>
                            Our mission is to provide durable, safe, and aesthetically pleasing storage and sanitary solutions.
                            With state-of-the-art technology and a dedicated team, we ensure every product meets global standards.
                        </p>
                        <div className="about-stats">
                            <div className="stat-item">
                                <span className="stat-number">10+</span>
                                <span className="stat-label">Years Experience</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-number">500+</span>
                                <span className="stat-label">Products</span>
                            </div>
                            <div className="stat-item">
                                <span className="stat-number">100%</span>
                                <span className="stat-label">Quality Check</span>
                            </div>
                        </div>
                    </div>
                    <div className={`about-visuals ${isVisible ? 'slide-in-right' : 'hidden'}`}>
                        {/* Using hero image as a placeholder for factory/process, styled via CSS */}
                        <div className="image-stack">
                            <img src="/about_factory.svg" alt="Factory Interior" className="about-img-main" />
                            <img src="/iml_container.svg" alt="Product Detail" className="about-img-small" />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
