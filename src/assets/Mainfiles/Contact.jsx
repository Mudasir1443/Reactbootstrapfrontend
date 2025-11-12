import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import './Contact.css';

export default function ContactPage() {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: ""
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prevState => ({
            ...prevState,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        
        // Simulate form submission
        setTimeout(() => {
            setIsSubmitting(false);
            setIsSubmitted(true);
            setFormData({
                name: "",
                email: "",
                phone: "",
                subject: "",
                message: ""
            });
        }, 2000);
    };

    const contactInfo = [
        {
            icon: "📍",
            title: "Visit Us",
            details: ["Saima Mall, Main Commercial Area", "City Center, Karachi", "Pakistan"],
            link: "/visit",
            linkText: "Get Directions"
        },
        {
            icon: "📞",
            title: "Call Us",
            details: ["+92 21 12345678", "+92 300 1234567", "Mon-Sun: 10AM - 10PM"],
            link: "tel:+922112345678",
            linkText: "Call Now"
        },
        {
            icon: "✉️",
            title: "Email Us",
            details: ["info@saimamall.com", "support@saimamall.com", "marketing@saimamall.com"],
            link: "mailto:info@saimamall.com",
            linkText: "Send Email"
        },
        {
            icon: "🕒",
            title: "Opening Hours",
            details: ["Monday - Sunday: 10:00 AM - 10:00 PM", "Food Court: 10:00 AM - 11:00 PM", "Entertainment Zone: 11:00 AM - 12:00 AM"],
            link: "/hours",
            linkText: "View All Hours"
        }
    ];

    const departments = [
        {
            name: "Customer Service",
            email: "customerservice@saimamall.com",
            phone: "+92 21 12345679",
            description: "For general inquiries and customer support"
        },
        {
            name: "Leasing & Retail",
            email: "leasing@saimamall.com",
            phone: "+92 21 12345680",
            description: "For store leasing and retail partnerships"
        },
        {
            name: "Marketing & Events",
            email: "marketing@saimamall.com",
            phone: "+92 21 12345681",
            description: "For events, promotions, and marketing collaborations"
        },
        {
            name: "Facility Management",
            email: "facilities@saimamall.com",
            phone: "+92 21 12345682",
            description: "For maintenance and facility-related issues"
        }
    ];

    const faqs = [
        {
            question: "What are your parking facilities?",
            answer: "We offer 2000+ secure parking spaces with valet service, disabled parking, and family parking zones. Parking is free for the first 3 hours."
        },
        {
            question: "Do you have wheelchair accessibility?",
            answer: "Yes, Saima Mall is fully wheelchair accessible with ramps, elevators, and accessible restrooms throughout the facility."
        },
        {
            question: "Are pets allowed in the mall?",
            answer: "Only service animals are permitted inside the mall. We have pet-friendly areas in our outdoor spaces."
        },
        {
            question: "Do you offer gift cards?",
            answer: "Yes, we offer Saima Mall gift cards that can be used at any store, restaurant, or entertainment venue within the mall."
        }
    ];

    const whyVisitFeatures = [
        {
            icon: "🛍️",
            title: "200+ Premium Stores",
            description: "From luxury brands to local favorites, discover the best shopping experience"
        },
        {
            icon: "🍽️",
            title: "50+ Dining Options",
            description: "International cuisine, local delicacies, and fine dining restaurants"
        },
        {
            icon: "🎬",
            title: "Entertainment Hub",
            description: "Cinema, gaming arcade, and family entertainment center"
        },
        {
            icon: "⭐",
            title: "Luxury Experience",
            description: "Premium amenities, exceptional service, and world-class facilities"
        }
    ];

    return (
        <div className="saima-contact-page">
            {/* Hero Section */}
            <section className="saima-contact-hero">
                <div className="container">
                    <div className="saima-contact-hero-content">
                        <h1 className="saima-contact-title">Get In Touch</h1>
                        <p className="saima-contact-subtitle">
                            We're here to help! Reach out to us with any questions, feedback, or inquiries about Saima Mall.
                        </p>
                    </div>
                </div>
                <div className="saima-contact-hero-image">
                    <img 
                        src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1200&h=400&fit=crop&auto=format" 
                        alt="Saima Mall Contact" 
                    />
                </div>
            </section>

            {/* Contact Information */}
            <section className="saima-contact-info-section">
                <div className="container">
                    <div className="saima-section-header">
                        <h2>Contact Information</h2>
                        <p>Multiple ways to reach us at Saima Mall</p>
                    </div>
                    <div className="saima-contact-info-grid">
                        {contactInfo.map((info, index) => (
                            <div key={index} className="saima-contact-info-card">
                                <div className="saima-contact-icon">{info.icon}</div>
                                <h3>{info.title}</h3>
                                <div className="saima-contact-details">
                                    {info.details.map((detail, idx) => (
                                        <p key={idx}>{detail}</p>
                                    ))}
                                </div>
                                <a href={info.link} className="saima-contact-link">
                                    {info.linkText}
                                </a>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Contact Form & Map Section */}
            <section className="saima-contact-form-section">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-7">
                            <div className="saima-contact-form-container">
                                <h2>Send Us a Message</h2>
                                <p>Fill out the form below and we'll get back to you within 24 hours.</p>
                                
                                {isSubmitted ? (
                                    <div className="saima-form-success">
                                        <div className="saima-success-icon">✓</div>
                                        <h3>Thank You!</h3>
                                        <p>Your message has been sent successfully. We'll get back to you soon.</p>
                                        <button 
                                            className="saima-btn saima-btn-primary"
                                            onClick={() => setIsSubmitted(false)}
                                        >
                                            Send Another Message
                                        </button>
                                    </div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="saima-contact-form">
                                        <div className="row">
                                            <div className="col-md-6">
                                                <div className="saima-form-group">
                                                    <label htmlFor="name">Full Name *</label>
                                                    <input
                                                        type="text"
                                                        id="name"
                                                        name="name"
                                                        value={formData.name}
                                                        onChange={handleInputChange}
                                                        required
                                                        placeholder="Enter your full name"
                                                    />
                                                </div>
                                            </div>
                                            <div className="col-md-6">
                                                <div className="saima-form-group">
                                                    <label htmlFor="email">Email Address *</label>
                                                    <input
                                                        type="email"
                                                        id="email"
                                                        name="email"
                                                        value={formData.email}
                                                        onChange={handleInputChange}
                                                        required
                                                        placeholder="Enter your email"
                                                    />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="row">
                                            <div className="col-md-6">
                                                <div className="saima-form-group">
                                                    <label htmlFor="phone">Phone Number</label>
                                                    <input
                                                        type="tel"
                                                        id="phone"
                                                        name="phone"
                                                        value={formData.phone}
                                                        onChange={handleInputChange}
                                                        placeholder="Enter your phone number"
                                                    />
                                                </div>
                                            </div>
                                            <div className="col-md-6">
                                                <div className="saima-form-group">
                                                    <label htmlFor="subject">Subject *</label>
                                                    <select
                                                        id="subject"
                                                        name="subject"
                                                        value={formData.subject}
                                                        onChange={handleInputChange}
                                                        required
                                                    >
                                                        <option value="">Select a subject</option>
                                                        <option value="general">General Inquiry</option>
                                                        <option value="feedback">Feedback</option>
                                                        <option value="complaint">Complaint</option>
                                                        <option value="partnership">Business Partnership</option>
                                                        <option value="leasing">Store Leasing</option>
                                                        <option value="events">Events & Promotions</option>
                                                    </select>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="saima-form-group">
                                            <label htmlFor="message">Message *</label>
                                            <textarea
                                                id="message"
                                                name="message"
                                                value={formData.message}
                                                onChange={handleInputChange}
                                                required
                                                rows="6"
                                                placeholder="Tell us how we can help you..."
                                            ></textarea>
                                        </div>
                                        <button 
                                            type="submit" 
                                            className="saima-btn saima-btn-primary saima-btn-submit"
                                            disabled={isSubmitting}
                                        >
                                            {isSubmitting ? (
                                                <>
                                                    <span className="saima-loading-spinner"></span>
                                                    Sending...
                                                </>
                                            ) : (
                                                "Send Message"
                                            )}
                                        </button>
                                    </form>
                                )}
                            </div>
                        </div>
                        <div className="col-lg-5">
                            <div className="saima-map-container">
                                <h3>Find Us Here</h3>
                                <div className="saima-map-placeholder">
                                    <div className="saima-map-overlay">
                                        <h4>Saima Mall</h4>
                                        <p>Main Commercial Area, City Center</p>
                                        <p>Karachi, Pakistan</p>
                                        <button className="saima-btn saima-btn-secondary">
                                            Open in Google Maps
                                        </button>
                                    </div>
                                    <img 
                                        src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600&h=400&fit=crop&auto=format" 
                                        alt="Saima Mall Location" 
                                    />
                                </div>
                                <div className="saima-map-info">
                                    <h4>Quick Directions</h4>
                                    <ul>
                                        <li>📍 15 mins from Jinnah International Airport</li>
                                        <li>🚇 5 mins walk from City Center Metro Station</li>
                                        <li>🚗 Ample parking available</li>
                                        <li>🚌 Multiple bus routes nearby</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Departments Section */}
            <section className="saima-departments-section">
                <div className="container">
                    <div className="saima-section-header">
                        <h2>Contact Specific Departments</h2>
                        <p>Get in touch with the right team for your inquiry</p>
                    </div>
                    <div className="saima-departments-grid">
                        {departments.map((dept, index) => (
                            <div key={index} className="saima-department-card">
                                <h3>{dept.name}</h3>
                                <p className="saima-dept-description">{dept.description}</p>
                                <div className="saima-dept-contact">
                                    <div className="saima-dept-email">
                                        <span>📧</span>
                                        <a href={`mailto:${dept.email}`}>{dept.email}</a>
                                    </div>
                                    <div className="saima-dept-phone">
                                        <span>📞</span>
                                        <a href={`tel:${dept.phone}`}>{dept.phone}</a>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="saima-faq-section">
                <div className="container">
                    <div className="saima-section-header">
                        <h2>Frequently Asked Questions</h2>
                        <p>Quick answers to common questions about Saima Mall</p>
                    </div>
                    <div className="saima-faq-grid">
                        {faqs.map((faq, index) => (
                            <div key={index} className="saima-faq-item">
                                <h4>{faq.question}</h4>
                                <p>{faq.answer}</p>
                            </div>
                        ))}
                    </div>
                    <div className="saima-faq-cta">
                        <p>Still have questions? <button onClick={() => navigate("/support")}>Visit our Support Center</button></p>
                    </div>
                </div>
            </section>

            {/* Why Visit Us Section */}
            <section className="saima-why-visit-section">
                <div className="container">
                    <div className="saima-section-header">
                        <h2>Why Visit Saima Mall?</h2>
                        <p>Discover what makes us the premier shopping destination in the city</p>
                    </div>
                    <div className="saima-why-visit-grid">
                        {whyVisitFeatures.map((feature, index) => (
                            <div key={index} className="saima-why-visit-card">
                                <div className="saima-why-visit-icon">{feature.icon}</div>
                                <h3>{feature.title}</h3>
                                <p>{feature.description}</p>
                            </div>
                        ))}
                    </div>
                    <div className="saima-why-visit-cta">
                        <div className="saima-why-visit-content">
                            <h3>Ready to Experience Saima Mall?</h3>
                            <p>Join thousands of satisfied visitors who choose Saima Mall for their shopping, dining, and entertainment needs.</p>
                            <div className="saima-why-visit-actions">
                                <button
                                    className="saima-btn saima-btn-primary"
                                    onClick={() => navigate("/visit")}
                                >
                                    Plan Your Visit
                                </button>
                                <button
                                    className="saima-btn saima-btn-secondary"
                                    onClick={() => navigate("/stores")}
                                >
                                    Explore Stores
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            
        </div>
    );
}