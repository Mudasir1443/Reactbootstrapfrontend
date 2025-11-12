import React from "react";
import { useNavigate } from "react-router-dom";
import './About.css';

export default function AboutPage() {
    const navigate = useNavigate();

    const milestones = [
        {
            year: "2010",
            title: "Grand Opening",
            description: "Saima Mall opened its doors with 50 premium stores and restaurants"
        },
        {
            year: "2013",
            title: "First Expansion",
            description: "Added luxury wing with international designer brands"
        },
        {
            year: "2016",
            title: "Entertainment Zone",
            description: "Launched cinema complex and family entertainment center"
        },
        {
            year: "2020",
            title: "Digital Transformation",
            description: "Implemented smart mall technology and mobile app"
        },
        {
            year: "2024",
            title: "Premium Renovation",
            description: "Complete redesign with sustainable features and luxury amenities"
        }
    ];

    const leadershipTeam = [
        {
            name: "Ahmed Khan",
            position: "Chief Executive Officer",
            image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=300&h=300&fit=crop&auto=format",
            description: "20+ years in retail management and commercial development"
        },
        {
            name: "Sarah Johnson",
            position: "Operations Director",
            image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&h=300&fit=crop&auto=format",
            description: "Expert in customer experience and retail operations"
        },
        {
            name: "Michael Chen",
            position: "Marketing Director",
            image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&auto=format",
            description: "Specialized in brand development and digital marketing"
        },
        {
            name: "Elena Rodriguez",
            position: "Retail Director",
            image: "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=300&h=300&fit=crop&auto=format",
            description: "15 years experience in luxury retail and brand partnerships"
        }
    ];

    const values = [
        {
            icon: "⭐",
            title: "Excellence",
            description: "We strive for excellence in every aspect of the shopping experience"
        },
        {
            icon: "🤝",
            title: "Community",
            description: "Building strong relationships with our customers and partners"
        },
        {
            icon: "🌱",
            title: "Sustainability",
            description: "Committed to environmentally responsible operations"
        },
        {
            icon: "💡",
            title: "Innovation",
            description: "Continuously evolving to meet changing customer needs"
        },
        {
            icon: "❤️",
            title: "Customer First",
            description: "Our customers are at the heart of everything we do"
        },
        {
            icon: "🏆",
            title: "Quality",
            description: "Maintaining the highest standards in all our offerings"
        }
    ];

    const awards = [
        {
            year: "2023",
            title: "Best Shopping Mall Award",
            organization: "Retail Excellence Awards"
        },
        {
            year: "2022",
            title: "Sustainable Business Award",
            organization: "Green Business Council"
        },
        {
            year: "2021",
            title: "Customer Service Excellence",
            organization: "Service Quality Association"
        },
        {
            year: "2020",
            title: "Innovation in Retail",
            organization: "Retail Technology Forum"
        }
    ];

    return (
        <div className="saima-about-page">
            {/* Hero Section */}
            <section className="saima-about-hero">
                <div className="container">
                    <div className="saima-about-hero-content">
                        {/* <div className="saima-about-breadcrumb">
                            <button onClick={() => navigate("/")}>Home</button>
                            <span>/</span>
                            <span>About Us</span>
                        </div> */}
                        <h1 className="saima-about-title">About Saima Mall</h1>
                        <p className="saima-about-subtitle">
                            For over a decade, Saima Mall has been the premier destination for luxury shopping, 
                            fine dining, and world-class entertainment in the heart of the city.
                        </p>
                    </div>
                </div>
                <div className="saima-about-hero-image">
                    <img 
                        src="https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=1200&h=600&fit=crop&auto=format" 
                        alt="Saima Mall Interior" 
                    />
                </div>
            </section>

            {/* Introduction Section */}
            <section className="saima-about-intro">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-6">
                            <div className="saima-intro-content">
                                <h2>Our Story</h2>
                                <p>
                                    Established in 2010, Saima Mall began as a vision to create the ultimate shopping 
                                    destination that combines luxury, convenience, and exceptional customer service. 
                                    From our humble beginnings with 50 stores, we have grown into a retail landmark 
                                    housing over 200 premium brands and restaurants.
                                </p>
                                <p>
                                    Today, we serve more than 100,000 visitors weekly and have become an integral 
                                    part of the community, hosting events, supporting local businesses, and providing 
                                    employment opportunities for thousands of people.
                                </p>
                                <div className="saima-intro-stats">
                                    <div className="saima-intro-stat">
                                        <h3>14+</h3>
                                        <p>Years of Excellence</p>
                                    </div>
                                    <div className="saima-intro-stat">
                                        <h3>200+</h3>
                                        <p>Premium Stores</p>
                                    </div>
                                    <div className="saima-intro-stat">
                                        <h3>100K+</h3>
                                        <p>Weekly Visitors</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="saima-intro-visual">
                                <img 
                                    src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop&auto=format" 
                                    alt="Saima Mall Stores" 
                                    className="saima-intro-image"
                                />
                                <div className="saima-intro-badge">
                                    <span>🏆 Award Winning</span>
                                    <p>Recognized for excellence in retail</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission & Vision Section */}
            <section className="saima-mission-section">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-6">
                            <div className="saima-mission-card">
                                <div className="saima-mission-icon">🎯</div>
                                <h3>Our Mission</h3>
                                <p>
                                    To create exceptional shopping experiences by offering premium brands, 
                                    outstanding customer service, and innovative retail environments that 
                                    inspire and delight our customers every day.
                                </p>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="saima-vision-card">
                                <div className="saima-vision-icon">🔭</div>
                                <h3>Our Vision</h3>
                                <p>
                                    To be the leading retail destination that sets the standard for luxury 
                                    shopping, community engagement, and sustainable business practices 
                                    in the region.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="saima-values-section">
                <div className="container">
                    <div className="saima-section-header">
                        <h2>Our Values</h2>
                        <p>The principles that guide everything we do at Saima Mall</p>
                    </div>
                    <div className="saima-values-grid">
                        {values.map((value, index) => (
                            <div key={index} className="saima-value-card">
                                <div className="saima-value-icon">{value.icon}</div>
                                <h4>{value.title}</h4>
                                <p>{value.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Timeline Section */}
            <section className="saima-timeline-section">
                <div className="container">
                    <div className="saima-section-header">
                        <h2>Our Journey</h2>
                        <p>Key milestones in Saima Mall's growth and development</p>
                    </div>
                    <div className="saima-timeline">
                        {milestones.map((milestone, index) => (
                            <div key={index} className="saima-timeline-item">
                                <div className="saima-timeline-year">
                                    <span>{milestone.year}</span>
                                </div>
                                <div className="saima-timeline-content">
                                    <h4>{milestone.title}</h4>
                                    <p>{milestone.description}</p>
                                </div>
                                <div className="saima-timeline-line"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Leadership Section */}
            <section className="saima-leadership-section">
                <div className="container">
                    <div className="saima-section-header">
                        <h2>Leadership Team</h2>
                        <p>Meet the experienced professionals guiding Saima Mall's success</p>
                    </div>
                    <div className="saima-leadership-grid">
                        {leadershipTeam.map((member, index) => (
                            <div key={index} className="saima-leader-card">
                                <div className="saima-leader-image">
                                    <img src={member.image} alt={member.name} />
                                    <div className="saima-leader-overlay">
                                        <p>{member.description}</p>
                                    </div>
                                </div>
                                <div className="saima-leader-info">
                                    <h4>{member.name}</h4>
                                    <p className="saima-leader-position">{member.position}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Awards Section */}
            <section className="saima-awards-section">
                <div className="container">
                    <div className="saima-section-header">
                        <h2>Awards & Recognition</h2>
                        <p>Celebrating our achievements and industry recognition</p>
                    </div>
                    <div className="saima-awards-grid">
                        {awards.map((award, index) => (
                            <div key={index} className="saima-award-card">
                                <div className="saima-award-year">{award.year}</div>
                                <h4>{award.title}</h4>
                                <p>{award.organization}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="saima-about-cta">
                <div className="container">
                    <div className="saima-about-cta-content">
                        <h2>Experience Saima Mall</h2>
                        <p>Visit us today and discover why we're the city's preferred shopping destination</p>
                        <div className="saima-about-cta-actions">
                            <button
                                className="saima-btn saima-btn-primary"
                                onClick={() => navigate("/visit")}
                            >
                                Plan Your Visit
                            </button>
                            <button
                                className="saima-btn saima-btn-secondary"
                                onClick={() => navigate("/contact")}
                            >
                                Contact Us
                            </button>
                        </div>
                    </div>
                </div>
            </section>

           
        </div>
    );
}