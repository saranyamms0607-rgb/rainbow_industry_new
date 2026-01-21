import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMobileMenu = () => setMobileMenuOpen(!mobileMenuOpen);
    const toggleDropdown = () => setDropdownOpen(!dropdownOpen);

    const scrollToSection = (id) => {
        setMobileMenuOpen(false);
        setDropdownOpen(false);

        // If not on home page, navigate to home first with hash
        if (location.pathname !== '/') {
            // Navigation is handled by Link to="/" with hash, but we might need to manually scroll if we are not navigating
            // The Link component with hash usually handles it, but sometimes needs help.
            // For simplicity, we'll let existing Links with # work.
            return;
        }

        const element = document.getElementById(id);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth' });
        }
    };

    // Helper for hash links
    const HashLink = ({ to, children, className, onClick }) => {
        const isHome = location.pathname === '/';
        // If on home, regular anchor or just scroll
        // If not on home, link to /#section
        return (
            <a
                href={isHome ? `#${to}` : `/#${to}`}
                className={className}
                onClick={(e) => {
                    if (onClick) onClick();
                    if (isHome) {
                        e.preventDefault();
                        scrollToSection(to);
                    }
                }}
            >
                {children}
            </a>
        );
    };

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="container navbar-container">
                <Link to="/" className="navbar-logo" onClick={() => window.scrollTo(0, 0)}>
                    <img src="/logo.jpg" alt="Rainbow Industry" />
                    <span>Rainbow Industry</span>
                </Link>

                <div className={`navbar-links ${mobileMenuOpen ? 'active' : ''}`}>
                    <Link to="/" className="nav-link" onClick={() => {
                        setMobileMenuOpen(false);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}>Home</Link>
                    <HashLink to="about" className="nav-link">About Us</HashLink>
                    <HashLink to="teams" className="nav-link">Teams</HashLink>

                    <div
                        className="nav-item-dropdown"
                        onMouseEnter={() => setDropdownOpen(true)}
                        onMouseLeave={() => setDropdownOpen(false)}
                    >
                        <span className="nav-link dropdown-trigger" onClick={toggleDropdown}>
                            Products <span className="arrow">▼</span>
                        </span>
                        <div className={`dropdown-menu ${dropdownOpen ? 'show' : ''}`}>
                            <Link to="/products/iml" className="dropdown-item" onClick={() => setMobileMenuOpen(false)}>IML Container</Link>
                            <Link to="/products/food" className="dropdown-item" onClick={() => setMobileMenuOpen(false)}>Food Container</Link>
                            <Link to="/products/sanitary" className="dropdown-item" onClick={() => setMobileMenuOpen(false)}>Sanitary Brush</Link>
                        </div>
                    </div>

                    <HashLink to="contact" className="nav-link contact-btn">Contact Us</HashLink>
                </div>

                <div className="mobile-toggle" onClick={toggleMobileMenu}>
                    <span className="bar"></span>
                    <span className="bar"></span>
                    <span className="bar"></span>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
