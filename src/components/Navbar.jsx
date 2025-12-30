import React, { useState, useEffect } from 'react';
import './Navbar.css';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
            <div className="navbar-logo">
                <a href="#">Sammanuat LLC</a>
            </div>
            <ul className="navbar-links">
                <li><a href="#home" className="nav-link">Home</a></li>
                <li><a href="#services" className="nav-link">Services</a></li>
                <li><a href="#about" className="nav-link">About</a></li>
                <li><a href="#contact" className="nav-link">Contact</a></li>
                <li><button className="btn-primary">Get Started</button></li>
            </ul>
            {/* Mobile menu toggle would go here */}
        </nav>
    );
};

export default Navbar;
