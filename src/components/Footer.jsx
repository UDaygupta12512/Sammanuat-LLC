import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div>
                    <div className="footer-logo">Sammanuat LLC</div>
                    <p>© {new Date().getFullYear()} All rights reserved.</p>
                </div>
                <div className="social-links">
                    <a href="#" className="social-link">Twitter</a>
                    <a href="#" className="social-link">LinkedIn</a>
                    <a href="#" className="social-link">Instagram</a>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
