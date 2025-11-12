import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import './Navbar.css';

export default function Navbar() {
    const navigate = useNavigate();
    const [activeDropdown, setActiveDropdown] = useState(null);
    const [searchQuery, setSearchQuery] = useState("");
    const [isNavbarOpen, setIsNavbarOpen] = useState(false);

    const handleDropdownToggle = (dropdown) => {
        setActiveDropdown(activeDropdown === dropdown ? null : dropdown);
    };

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/search?q=${encodeURIComponent(searchQuery)}`);
            scrollToTop();
        }
    };

    const handleNavbarToggle = () => {
        setIsNavbarOpen(!isNavbarOpen);
    };

    const handleNavbarClose = () => {
        setIsNavbarOpen(false);
        setActiveDropdown(null);
    };

    const scrollToTop = () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    };

    const handleNavigation = (path) => {
        navigate(path);
        scrollToTop();
        handleNavbarClose();
    };

    // ✅ Updated paths to match App.jsx routes
    const servicesDropdown = [
        { name: "Shopping", path: "/ShoppingServices" },
        { name: "Dining", path: "/DiningServices" },
        { name: "Entertainment", path: "/Entertainment" },
        { name: "Parking", path: "/Parking" },
        { name: "Event", path: "/Event" }
    ];

    return (
        <>
            <nav className="navbar navbar-expand-lg navbar-light saima-navbar fixed-top">
                <div className="container-fluid">
                    <Link 
                        className="navbar-brand saima-brand" 
                        to="/" 
                        onClick={() => {
                            handleNavbarClose();
                            scrollToTop();
                        }}
                    >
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
                    </Link>

                    <div className="navbar-toggler-container">
                        <button 
                            className={`navbar-toggler saima-toggler ${isNavbarOpen ? 'active' : ''}`}
                            type="button" 
                            onClick={handleNavbarToggle}
                            aria-controls="navbarContent" 
                            aria-expanded={isNavbarOpen}
                            aria-label="Toggle navigation"
                        >
                            <span className="toggler-icon"></span>
                            <span className="toggler-icon"></span>
                            <span className="toggler-icon"></span>
                        </button>
                    </div>

                    <div className={`collapse navbar-collapse ${isNavbarOpen ? 'show' : ''}`} id="navbarContent">
                        <ul className="navbar-nav mx-auto mb-2 mb-lg-0 saima-nav">
                            <li className="nav-item">
                                <Link className="nav-link saima-link" to="/" onClick={() => handleNavigation("/")}>
                                    Home
                                </Link>
                            </li>

                            <li className="nav-item">
                                <Link className="nav-link saima-link" to="/about" onClick={() => handleNavigation("/about")}>
                                    About
                                </Link>
                            </li>

                            <li className="nav-item dropdown">
                                <button 
                                    className={`nav-link saima-link dropdown-toggle ${activeDropdown === 'services' ? 'active' : ''}`}
                                    onClick={() => handleDropdownToggle('services')}
                                >
                                    Services
                                </button>
                                <div className={`dropdown-menu saima-dropdown ${activeDropdown === 'services' ? 'show' : ''}`}>
                                    {servicesDropdown.map((service, index) => (
                                        <Link 
                                            key={index}
                                            className="dropdown-item saima-dropdown-item" 
                                            to={service.path}
                                            onClick={() => handleNavigation(service.path)}
                                        >
                                            {service.name}
                                        </Link>
                                    ))}
                                </div>
                            </li>

                            <li className="nav-item">
                                <Link className="nav-link saima-link" to="/contact" onClick={() => handleNavigation("/contact")}>
                                    Contact
                                </Link>
                            </li>
                        </ul>

                        <div className="d-flex align-items-center saima-actions">
                            <form className="search-form" onSubmit={handleSearch}>
                                <div className="search-container">
                                    <input 
                                        type="text" 
                                        className="search-input" 
                                        placeholder="Search stores, products..." 
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                    />
                                    <button type="submit" className="search-btn">
                                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path 
                                                d="M21 21L16.514 16.506L21 21ZM19 10.5C19 15.194 15.194 19 10.5 19C5.806 19 2 15.194 2 10.5C2 5.806 5.806 2 10.5 2C15.194 2 19 5.806 19 10.5Z" 
                                                stroke="currentColor" 
                                                strokeWidth="2" 
                                                strokeLinecap="round" 
                                                strokeLinejoin="round"
                                            />
                                        </svg>
                                    </button>
                                </div>
                            </form>

                            <button 
                                className="btn saima-connect-btn" 
                                onClick={() => handleNavigation("/connect")}
                            >
                                <span className="connect-icon">
                                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M8 12H16M8 8H16M8 16H12" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
                                        <path d="M3 9V15C3 16.1046 3.89543 17 5 17H19C20.1046 17 21 16.1046 21 15V9C21 7.89543 20.1046 7 19 7H5C3.89543 7 3 7.89543 3 9Z" stroke="currentColor" strokeWidth="2"/>
                                    </svg>
                                </span>
                                <span className="connect-text">Connect With Us</span>
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            <style jsx>{`
                body {
                    padding-top: 80px;
                }
                @media (max-width: 991.98px) {
                    body {
                        padding-top: 70px;
                    }
                }
            `}</style>
        </>
    );
}
