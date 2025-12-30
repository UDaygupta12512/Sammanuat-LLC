import React from 'react';
import './Hero.css';

const Hero = () => {
    return (
        <section id="home" className="hero">
            <div className="hero-content">
                <h1 className="hero-title">
                    Innovating the Future of <br />
                    <span>Digital Excellence</span>
                </h1>
                <p className="hero-subtitle">
                    Sammanuat LLC delivers cutting-edge software solutions tailored to elevate your business.
                    We transform ideas into reality with premium design and robust engineering.
                </p>
                <div className="hero-actions">
                    <button className="btn btn-primary">Get Started</button>
                    <button className="btn btn-secondary">Learn More</button>
                </div>
            </div>
        </section>
    );
};

export default Hero;
