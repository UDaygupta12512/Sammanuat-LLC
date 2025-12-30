import React from 'react';
import './About.css';

const About = () => {
    return (
        <section id="about" className="about">
            <div className="about-container">
                <div className="about-content">
                    <h2 className="about-title">Why Choose Sammanuat?</h2>
                    <p className="about-text">
                        We are a team of passionate developers and designers dedicated to pushing the boundaries of what's possible on the web.
                        At Sammanuat LLC, we believe that technology should not just solve problems but also inspire.
                    </p>
                    <p className="about-text">
                        Our approach combines technical expertise with creative vision to deliver software that stands out.
                    </p>
                    <div className="about-stats">
                        <div className="stat-item">
                            <h4>50+</h4>
                            <p>Projects Delivered</p>
                        </div>
                        <div className="stat-item">
                            <h4>98%</h4>
                            <p>Client Satisfaction</p>
                        </div>
                        <div className="stat-item">
                            <h4>24/7</h4>
                            <p>Support</p>
                        </div>
                    </div>
                </div>
                <div className="about-image">
                    {/* Placeholder for an actual image or graphic */}
                    <span style={{ zIndex: 1, fontSize: '5rem', opacity: 0.5 }}>🚀</span>
                </div>
            </div>
        </section>
    );
};

export default About;
