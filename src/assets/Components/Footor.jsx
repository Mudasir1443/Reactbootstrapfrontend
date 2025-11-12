import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import './Footor.css';

export default function Footer() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [isSubscribed, setIsSubscribed] = useState(false);

    const handleNavigation = (path) => {
        navigate(path);
        window.scrollTo(0, 0);
    };

    const handleSubscribe = (e) => {
        e.preventDefault();
        if (email) {
            setIsSubscribed(true);
            setEmail("");
            setTimeout(() => setIsSubscribed(false), 3000);
        }
    };

    const quickLinks = [
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
        { name: "Services", path: "/services" },
        { name: "Contact", path: "/Contact" }
    ];

    const supportLinks = [
        { name: "Help Center", path: "/support" },
        { name: "Contact Us", path: "/contact" },
        { name: "Privacy Policy", path: "/privacy" },
        { name: "Terms of Service", path: "/terms" }
    ];

    const servicesLinks = [
         { name: "Shopping", path: "/ShoppingServices" },
        { name: "Dining", path: "/DiningServices" },
        { name: "Entertainment", path: "/Entertainment" },
        { name: "Parking", path: "/Parking" },
        { name: "Event", path: "/Event" }
    ];

    return (
        <>
            <footer className="saima-footer">
                <section className="footer-main">
                    <div className="container">
                        <div className="footer-content">
                            {/* Brand Section */}
                            <div className="footer-brand-section">
                                <div className="footer-brand" onClick={() => handleNavigation("/")}>
                                    <div className="brand-container">
                                        <div className="logo-icon">
                                            <svg width="42" height="42" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <rect x="3" y="8" width="18" height="13" rx="2" fill="url(#buildingGradient)" stroke="#2563eb" strokeWidth="1.5"/>
                                                <rect x="5" y="10" width="3" height="2" rx="1" fill="#60a5fa"/>
                                                <rect x="10" y="10" width="3" height="2" rx="1" fill="#60a5fa"/>
                                                <rect x="15" y="10" width="3" height="2" rx="1" fill="#60a5fa"/>
                                                <rect x="5" y="14" width="3" height="2" rx="1" fill="#60a5fa"/>
                                                <rect x="10" y="14" width="3" height="2" rx="1" fill="#60a5fa"/>
                                                <rect x="15" y="14" width="3" height="2" rx="1" fill="#60a5fa"/>
                                                <rect x="9" y="17" width="6" height="4" rx="1" fill="#1e40af"/>
                                                <path d="M3 8L12 3L21 8" stroke="#1d4ed8" strokeWidth="1.5" fill="#1e40af"/>
                                                <path d="M12 3V1" stroke="#dc2626" strokeWidth="1.5"/>
                                                <rect x="12" y="1" width="2" height="1.5" fill="#dc2626" rx="0.5"/>
                                                <linearGradient id="buildingGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                                                    <stop offset="0%" stopColor="#3b82f6" />
                                                    <stop offset="100%" stopColor="#1d4ed8" />
                                                </linearGradient>
                                            </svg>
                                        </div>
                                        <div className="brand-text-container">
                                            <span className="brand-main">Saima Mall</span>
                                            <span className="brand-tagline">Premium Shopping Experience</span>
                                        </div>
                                    </div>
                                </div>
                                <p className="footer-description">
                                    Your premier destination for luxury shopping, fine dining, and entertainment. 
                                    Experience the best of retail therapy in a world-class environment.
                                </p>
                                <div className="contact-info">
                                    <div className="contact-item">
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M21 10C21 17 12 23 12 23C12 23 3 17 3 10C3 7.61305 3.94821 5.32387 5.63604 3.63604C7.32387 1.94821 9.61305 1 12 1C14.3869 1 16.6761 1.94821 18.364 3.63604C20.0518 5.32387 21 7.61305 21 10Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                            <path d="M12 13C13.6569 13 15 11.6569 15 10C15 8.34315 13.6569 7 12 7C10.3431 7 9 8.34315 9 10C9 11.6569 10.3431 13 12 13Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                        </svg>
                                        <span>123 Mall Street, City Center</span>
                                    </div>
                                    <div className="contact-item">
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M22 16.92V19.92C22 20.52 21.53 21 20.93 21H19.93C10.18 21 3 13.82 3 4.07V3.07C3 2.47 3.48 2 4.08 2H7.08C7.68 2 8.16 2.48 8.16 3.08C8.16 4.73 8.58 6.33 9.39 7.74C9.59 8.11 9.53 8.57 9.24 8.86L7.82 10.28C9.41 13.17 11.83 15.59 14.72 17.18L16.14 15.76C16.43 15.47 16.89 15.41 17.26 15.61C18.67 16.42 20.27 16.84 21.92 16.84C22.52 16.84 23 17.32 23 17.92Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                        </svg>
                                        <span>+1 (555) 123-4567</span>
                                    </div>
                                    <div className="contact-item">
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M4 4H20C21.1 4 22 4.9 22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                            <path d="M22 6L12 13L2 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                                        </svg>
                                        <span>info@saimamall.com</span>
                                    </div>
                                </div>
                            </div>

                            {/* Links Sections */}
                            <div className="footer-links-sections">
                                <div className="footer-links-group">
                                    <h5 className="footer-title">Quick Links</h5>
                                    <ul className="footer-links-list">
                                        {quickLinks.map((link, index) => (
                                            <li key={index}>
                                                <button onClick={() => handleNavigation(link.path)}>
                                                    {link.name}
                                                </button>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="footer-links-group">
                                    <h5 className="footer-title">Our Services</h5>
                                    <ul className="footer-links-list">
                                        {servicesLinks.map((link, index) => (
                                            <li key={index}>
                                                <button onClick={() => handleNavigation(link.path)}>
                                                    {link.name}
                                                </button>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                <div className="footer-links-group">
                                    <h5 className="footer-title">Support</h5>
                                    <ul className="footer-links-list">
                                        {supportLinks.map((link, index) => (
                                            <li key={index}>
                                                <button onClick={() => handleNavigation(link.path)}>
                                                    {link.name}
                                                </button>
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Newsletter Section */}
                                <div className="footer-newsletter">
                                    <h5 className="footer-title">Stay Updated</h5>
                                    <p className="newsletter-description">
                                        Subscribe to get special offers, free giveaways, and exclusive deals.
                                    </p>
                                    
                                    {isSubscribed ? (
                                        <div className="subscription-success">
                                            <div className="success-icon">
                                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
                                                </svg>
                                            </div>
                                            <div className="success-message">
                                                <h6>Thank you for subscribing!</h6>
                                                <p>You'll receive our latest updates.</p>
                                            </div>
                                        </div>
                                    ) : (
                                        <form onSubmit={handleSubscribe} className="newsletter-form">
                                            <div className="input-group">
                                                <input
                                                    type="email"
                                                    className="newsletter-input"
                                                    placeholder="Enter your email address"
                                                    value={email}
                                                    onChange={(e) => setEmail(e.target.value)}
                                                    required
                                                />
                                                <button type="submit" className="subscribe-btn">
                                                    <span>Subscribe</span>
                                                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M22 2L11 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                                        <path d="M22 2L15 22L11 13L2 9L22 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                                    </svg>
                                                </button>
                                            </div>
                                        </form>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Footer Bottom */}
                <div className="footer-bottom">
                    <div className="container">
                        <div className="footer-bottom-content">
                            <div className="copyright">
                                © 2024 Saima Mall. All rights reserved.
                            </div>
                            <div className="footer-bottom-links">
                                <div className="social-links">
                                    <a href="#" aria-label="Facebook" className="social-link">
                                        <svg width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                                            <path d="M16 8.049c0-4.446-3.582-8.05-8-8.05C3.58 0-.002 3.603-.002 8.05c0 4.017 2.926 7.347 6.75 7.951v-5.625h-2.03V8.05H6.75V6.275c0-2.017 1.195-3.131 3.022-3.131.876 0 1.791.157 1.791.157v1.98h-1.009c-.993 0-1.303.621-1.303 1.258v1.51h2.218l-.354 2.326H9.25V16c3.824-.604 6.75-3.934 6.75-7.951z"/>
                                        </svg>
                                    </a>
                                    <a href="#" aria-label="Instagram" className="social-link">
                                        <svg width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                                            <path d="M8 0C5.829 0 5.556.01 4.703.048 3.85.088 3.269.222 2.76.42a3.917 3.917 0 0 0-1.417.923A3.927 3.927 0 0 0 .42 2.76C.222 3.268.087 3.85.048 4.7.01 5.555 0 5.827 0 8.001c0 2.172.01 2.444.048 3.297.04.852.174 1.433.372 1.942.205.526.478.972.923 1.417.444.445.89.719 1.416.923.51.198 1.09.333 1.942.372C5.555 15.99 5.827 16 8 16s2.444-.01 3.298-.048c.851-.04 1.434-.174 1.943-.372a3.916 3.916 0 0 0 1.416-.923c.445-.445.718-.891.923-1.417.197-.509.332-1.09.372-1.942C15.99 10.445 16 10.173 16 8s-.01-2.445-.048-3.299c-.04-.851-.175-1.433-.372-1.941a3.926 3.926 0 0 0-.923-1.417A3.911 3.911 0 0 0 13.24.42c-.51-.198-1.092-.333-1.943-.372C10.443.01 10.172 0 7.998 0h.003zm-.717 1.442h.718c2.136 0 2.389.007 3.232.046.78.035 1.204.166 1.486.275.373.145.64.319.92.599.28.28.453.546.598.92.11.281.24.705.275 1.485.039.843.047 1.096.047 3.231s-.008 2.389-.047 3.232c-.035.78-.166 1.203-.275 1.485a2.47 2.47 0 0 1-.599.919c-.28.28-.546.453-.92.598-.28.11-.704.24-1.485.276-.843.038-1.096.047-3.232.047s-2.39-.009-3.233-.047c-.78-.036-1.203-.166-1.485-.276a2.478 2.478 0 0 1-.92-.598 2.48 2.48 0 0 1-.6-.92c-.109-.281-.24-.705-.275-1.485-.038-.843-.046-1.096-.046-3.233 0-2.136.008-2.388.046-3.231.036-.78.166-1.204.276-1.486.145-.373.319-.64.599-.92.28-.28.546-.453.92-.598.282-.11.705-.24 1.485-.276.738-.034 1.024-.044 2.515-.045v.002zm4.988 1.328a.96.96 0 1 0 0 1.92.96.96 0 0 0 0-1.92zm-4.27 1.122a4.109 4.109 0 1 0 0 8.217 4.109 4.109 0 0 0 0-8.217zm0 1.441a2.667 2.667 0 1 1 0 5.334 2.667 2.667 0 0 1 0-5.334z"/>
                                        </svg>
                                    </a>
                                    <a href="#" aria-label="Twitter" className="social-link">
                                        <svg width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                                            <path d="M5.026 15c6.038 0 9.341-5.003 9.341-9.334 0-.14 0-.282-.006-.422A6.685 6.685 0 0 0 16 3.542a6.658 6.658 0 0 1-1.889.518 3.301 3.301 0 0 0 1.447-1.817 6.533 6.533 0 0 1-2.087.793A3.286 3.286 0 0 0 7.875 6.03a9.325 9.325 0 0 1-6.767-3.429 3.289 3.289 0 0 0 1.018 4.382A3.323 3.323 0 0 1 .64 6.575v.045a3.288 3.288 0 0 0 2.632 3.218 3.203 3.203 0 0 1-.865.115 3.23 3.23 0 0 1-.614-.057 3.283 3.283 0 0 0 3.067 2.277A6.588 6.588 0 0 1 .78 13.58a6.32 6.32 0 0 1-.78-.045A9.344 9.344 0 0 0 5.026 15z"/>
                                        </svg>
                                    </a>
                                    <a href="#" aria-label="YouTube" className="social-link">
                                        <svg width="20" height="20" fill="currentColor" viewBox="0 0 16 16">
                                            <path d="M8.051 1.999h.089c.822.003 4.987.033 6.11.335a2.01 2.01 0 0 1 1.415 1.42c.101.38.172.883.22 1.402l.01.104.022.26.008.104c.065.914.073 1.77.074 1.957v.075c-.001.194-.01 1.108-.082 2.06l-.008.105-.009.104c-.05.572-.124 1.14-.235 1.558a2.007 2.007 0 0 1-1.415 1.42c-1.16.312-5.569.334-6.18.335h-.142c-.309 0-1.587-.006-2.927-.052l-.17-.006-.087-.004-.171-.007-.171-.007c-1.11-.049-2.167-.128-2.654-.26a2.007 2.007 0 0 1-1.415-1.419c-.111-.417-.185-.986-.235-1.558L.09 9.82l-.008-.104A31.4 31.4 0 0 1 0 7.68v-.123c.002-.215.01-.958.064-1.778l.007-.103.003-.052.008-.104.022-.26.01-.104c.048-.519.119-1.023.22-1.402a2.007 2.007 0 0 1 1.415-1.42c.487-.13 1.544-.21 2.654-.26l.17-.007.172-.006.086-.003.171-.007A99.788 99.788 0 0 1 7.858 2h.193zM6.4 5.209v4.818l4.157-2.408L6.4 5.209z"/>
                                        </svg>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    );
}