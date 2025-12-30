import React from 'react';
import './Services.css';

const services = [
    {
        title: 'Custom Software Development',
        description: 'We build tailored software solutions that address your unique business challenges and drive growth.',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="service-icon">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5" />
            </svg>
        )
    },
    {
        title: 'Cloud Solutions',
        description: 'Scalable and secure cloud infrastructure setup and management to ensure your business is always online.',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="service-icon">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 16.5V9.75m0 0 3 3m-3-3-3 3M6.75 19.5a4.5 4.5 0 0 1-1.41-8.775 5.25 5.25 0 0 1 10.233-2.33 3 3 0 0 1 3.758 3.848A3.752 3.752 0 0 1 18 19.5H6.75Z" />
            </svg>
        )
    },
    {
        title: 'UI/UX Design',
        description: 'User-centric design that creates engaging and intuitive experiences for your customers.',
        icon: (
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="service-icon">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.53 16.122a3 3 0 0 0-5.78 1.128 2.25 2.25 0 0 1-2.4 2.245 4.5 4.5 0 0 0 8.4-2.245c0-.399-.077-.78-.22-1.128Zm0 0a15.998 15.998 0 0 0 3.388-1.62m-5.043-.025a15.994 15.994 0 0 1 1.622-3.395m3.42 3.42a15.995 15.995 0 0 0 4.764-4.648l3.876-5.814a1.151 1.151 0 0 0-1.597-1.597L14.85 6.361a15.996 15.996 0 0 0-4.647 4.763m0 0c-.397-.399-.86-.874-1.388-1.418a2.97 2.97 0 0 1 0-4.204 3.25 3.25 0 0 1 4.204 0c.544.529 1.019.992 1.418 1.388" />
            </svg>
        )
    }
];

const Services = () => {
    return (
        <section id="services" className="services">
            <div className="section-header">
                <h2 className="section-title">Our Services</h2>
                <p className="section-subtitle">Comprehensive solutions for modern businesses.</p>
            </div>
            <div className="services-grid">
                {services.map((service, index) => (
                    <div key={index} className="service-card">
                        {service.icon}
                        <h3>{service.title}</h3>
                        <p>{service.description}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Services;
