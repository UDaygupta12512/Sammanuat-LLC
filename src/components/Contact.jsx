import React from 'react';
import './Footer.css'; // Utilizing Footer.css for shared/related styles if mostly structure

const Contact = () => {
    return (
        <section id="contact" className="contact">
            <div className="contact-container">
                <h2 className="section-title">Get in Touch</h2>
                <p className="section-subtitle">Ready to start your project? Send us a message.</p>
                <form className="contact-form" onSubmit={(e) => e.preventDefault()}>
                    <div className="form-group">
                        <label htmlFor="name">Name</label>
                        <input type="text" id="name" placeholder="John Doe" />
                    </div>
                    <div className="form-group">
                        <label htmlFor="email">Email</label>
                        <input type="email" id="email" placeholder="john@example.com" />
                    </div>
                    <div className="form-group">
                        <label htmlFor="message">Message</label>
                        <textarea id="message" rows="4" placeholder="Tell us about your project..."></textarea>
                    </div>
                    <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>Send Message</button>
                </form>
            </div>
        </section>
    );
};

export default Contact;
