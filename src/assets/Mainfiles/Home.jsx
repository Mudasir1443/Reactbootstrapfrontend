import React from "react";
import { useNavigate } from "react-router-dom";
import './Home.css';

export default function HomePage() {
    const navigate = useNavigate();

    const featuredStores = [
        {
            id: 1,
            title: "Luxury Fashion",
            category: "Fashion",
            image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop&auto=format",
            rating: 4.8,
            visitors: "2.4K",
            description: "Premium fashion brands and designer collections"
        },
        {
            id: 2,
            title: "Tech World",
            category: "Electronics",
            image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600&h=400&fit=crop&auto=format",
            rating: 4.9,
            visitors: "1.8K",
            description: "Latest gadgets and electronics from top brands"
        },
        {
            id: 3,
            title: "Food Court",
            category: "Dining",
            image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop&auto=format",
            rating: 4.7,
            visitors: "3.1K",
            description: "Diverse culinary experiences from around the world"
        },
        {
            id: 4,
            title: "Entertainment Zone",
            category: "Entertainment",
            image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=600&h=400&fit=crop&auto=format",
            rating: 4.6,
            visitors: "1.2K",
            description: "Cinema, gaming arcade, and family entertainment"
        }
    ];

    const upcomingEvents = [
        {
            id: 1,
            title: "Winter Fashion Show 2024",
            type: "Fashion Event",
            date: "Dec 15, 2024",
            time: "6:00 PM",
            participants: "15 Brands",
            status: "Upcoming",
            image: "https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?w=400&h=200&fit=crop&auto=format"
        },
        {
            id: 2,
            title: "Tech Expo & Launch",
            type: "Technology",
            date: "Dec 20, 2024",
            time: "10:00 AM",
            participants: "25 Exhibitors",
            status: "Registration Open",
            image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=200&fit=crop&auto=format"
        },
        {
            id: 3,
            title: "Food Festival 2024",
            type: "Culinary",
            date: "Jan 5, 2025",
            time: "11:00 AM",
            participants: "30 Restaurants",
            status: "Early Registration",
            image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=200&fit=crop&auto=format"
        }
    ];

    const mallServices = [
        {
            icon: "🛍️",
            title: "Shopping",
            description: "200+ premium stores and boutiques"
        },
        {
            icon: "🍽️",
            title: "Dining",
            description: "50+ restaurants and food outlets"
        },
        {
            icon: "🎬",
            title: "Entertainment",
            description: "Cinema, gaming, and family fun"
        },
        {
            icon: "🅿️",
            title: "Parking",
            description: "2000+ secure parking spaces"
        },
        {
            icon: "🎁",
            title: "Events",
            description: "Regular events and promotions"
        },
        {
            icon: "💎",
            title: "Luxury",
            description: "Premium brands and exclusive collections"
        }
    ];

    return (
        <div className="saima-homepage">
            {/* Hero Section */}
            <section className="saima-hero-section">
                <div className="saima-hero-background">
                    <div className="saima-hero-particles">
                        {[...Array(15)].map((_, i) => (
                            <div key={i} className="saima-particle" style={{
                                left: `${Math.random() * 100}%`,
                                animationDelay: `${Math.random() * 5}s`,
                                animationDuration: `${3 + Math.random() * 4}s`
                            }}></div>
                        ))}
                    </div>
                </div>
                <div className="container">
                    <div className="row align-items-center min-vh-100">
                        <div className="col-lg-6">
                            <div className="saima-hero-content">
                                <div className="saima-hero-badge">
                                    <span>🏪 Premium Shopping Destination</span>
                                </div>
                                <h1 className="saima-hero-title">
                                    Welcome to <span className="saima-gradient-text">Saima Mall</span>
                                </h1>
                                <p className="saima-hero-subtitle">
                                    Experience luxury shopping, fine dining, and world-class entertainment 
                                    in the heart of the city. Your ultimate destination for premium retail therapy.
                                </p>
                                <div className="saima-hero-actions">
                                    <button
                                        className="saima-btn saima-btn-primary saima-btn-hero"
                                        onClick={() => navigate("/services")}
                                    >
                                        <span className="saima-btn-icon">🛍️</span>
                                        Explore Stores
                                    </button>
                                    <button
                                        className="saima-btn saima-btn-secondary saima-btn-hero"
                                        onClick={() => navigate("/events")}
                                    >
                                        <span className="saima-btn-icon">📅</span>
                                        View Events
                                    </button>
                                </div>
                                <div className="saima-hero-features">
                                    <div className="saima-feature">
                                        <div className="saima-feature-icon">⭐</div>
                                        <div className="saima-feature-text">
                                            <span>Premium Brands</span>
                                            <small>200+ stores</small>
                                        </div>
                                    </div>
                                    <div className="saima-feature">
                                        <div className="saima-feature-icon">🍽️</div>
                                        <div className="saima-feature-text">
                                            <span>Fine Dining</span>
                                            <small>50+ restaurants</small>
                                        </div>
                                    </div>
                                    <div className="saima-feature">
                                        <div className="saima-feature-icon">🎬</div>
                                        <div className="saima-feature-text">
                                            <span>Entertainment</span>
                                            <small>Cinema & gaming</small>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="saima-hero-visual">
                                <div className="saima-main-showcase">
                                    <img 
                                        src="https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=600&h=400&fit=crop&auto=format" 
                                        alt="Saima Mall Interior" 
                                        className="saima-showcase-image"
                                    />
                                    <div className="saima-showcase-overlay">
                                        <div className="saima-showcase-content">
                                            <h4>Now Open</h4>
                                            <h3>Luxury Wing</h3>
                                            <p>Experience premium shopping</p>
                                            <button className="saima-btn saima-btn-visit">
                                                Visit Now
                                            </button>
                                        </div>
                                    </div>
                                </div>
                                <div className="saima-floating-cards">
                                    <div className="saima-floating-card saima-card-1">
                                        <img src={featuredStores[1].image} alt="Tech World" />
                                        <div className="saima-card-badge">Electronics</div>
                                    </div>
                                    <div className="saima-floating-card saima-card-2">
                                        <img src={featuredStores[2].image} alt="Food Court" />
                                        <div className="saima-card-badge">Dining</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="saima-stats-section">
                <div className="container">
                    <div className="saima-stats-grid">
                        <div className="saima-stat-item">
                            <div className="saima-stat-icon">🏪</div>
                            <div className="saima-stat-content">
                                <h3 data-count="200">200+</h3>
                                <p>Premium Stores</p>
                            </div>
                            <div className="saima-stat-glow"></div>
                        </div>
                        <div className="saima-stat-item">
                            <div className="saima-stat-icon">🍽️</div>
                            <div className="saima-stat-content">
                                <h3 data-count="50">50+</h3>
                                <p>Restaurants</p>
                            </div>
                            <div className="saima-stat-glow"></div>
                        </div>
                        <div className="saima-stat-item">
                            <div className="saima-stat-icon">🎬</div>
                            <div className="saima-stat-content">
                                <h3 data-count="10">10+</h3>
                                <p>Entertainment Zones</p>
                            </div>
                            <div className="saima-stat-glow"></div>
                        </div>
                        <div className="saima-stat-item">
                            <div className="saima-stat-icon">⭐</div>
                            <div className="saima-stat-content">
                                <h3 data-count="100">100K+</h3>
                                <p>Weekly Visitors</p>
                            </div>
                            <div className="saima-stat-glow"></div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section className="saima-services-section">
                <div className="container">
                    <div className="saima-section-header">
                        <h2 className="saima-section-title">Our Services</h2>
                        <p className="saima-section-subtitle">Everything you need for an exceptional shopping experience</p>
                    </div>
                    <div className="saima-services-grid">
                        {mallServices.map((service, index) => (
                            <div key={index} className="saima-service-card">
                                <div className="saima-service-icon">{service.icon}</div>
                                <h3 className="saima-service-title">{service.title}</h3>
                                <p className="saima-service-description">{service.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Stores */}
            <section className="saima-stores-section">
                <div className="container">
                    <div className="saima-section-header">
                        <h2 className="saima-section-title">Featured Stores</h2>
                        <p className="saima-section-subtitle">Discover our premium retail partners and exclusive brands</p>
                    </div>
                    <div className="saima-stores-grid">
                        {featuredStores.map((store) => (
                            <div key={store.id} className="saima-store-card">
                                <div className="saima-store-image">
                                    <img src={store.image} alt={store.title} />
                                    <div className="saima-store-overlay">
                                        <div className="saima-overlay-content">
                                            <button
                                                className="saima-btn-visit-store"
                                                onClick={() => navigate(`/stores/${store.id}`)}
                                            >
                                                <span>Visit Store</span>
                                            </button>
                                            <p className="saima-store-description">{store.description}</p>
                                        </div>
                                    </div>
                                    <div className="saima-store-badges">
                                        <div className="saima-store-badge saima-rating">
                                            ⭐ {store.rating}
                                        </div>
                                        <div className="saima-store-badge saima-category">
                                            {store.category}
                                        </div>
                                    </div>
                                </div>
                                <div className="saima-store-content">
                                    <h3 className="saima-store-title">{store.title}</h3>
                                    <div className="saima-store-meta">
                                        <span className="saima-store-visitors">👥 {store.visitors}/day</span>
                                    </div>
                                    <div className="saima-store-actions">
                                        <button
                                            className="saima-btn saima-btn-outline"
                                            onClick={() => navigate(`/stores/${store.id}`)}
                                        >
                                            View Details
                                        </button>
                                        <button
                                            className="saima-btn saima-btn-primary"
                                            onClick={() => navigate(`/stores/${store.id}`)}
                                        >
                                            Visit Store
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Events Section */}
            <section className="saima-events-section">
                <div className="container">
                    <div className="saima-section-header">
                        <h2 className="saima-section-title">Upcoming Events</h2>
                        <p className="saima-section-subtitle">Join our exciting events and special promotions</p>
                    </div>
                    <div className="saima-events-grid">
                        {upcomingEvents.map((event) => (
                            <div key={event.id} className="saima-event-card">
                                <div className="saima-event-image">
                                    <img src={event.image} alt={event.title} />
                                    <div className="saima-event-overlay">
                                        <div className="saima-event-date">
                                            <strong>{event.date}</strong>
                                            <span>{event.time}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className="saima-event-content">
                                    <div className="saima-event-header">
                                        <div className="saima-event-status">{event.status}</div>
                                        <h3 className="saima-event-title">{event.title}</h3>
                                        <div className="saima-event-type">{event.type}</div>
                                    </div>
                                    <div className="saima-event-details">
                                        <div className="saima-detail">
                                            <span className="saima-detail-label">📅 Date & Time</span>
                                            <span className="saima-detail-value">{event.date} • {event.time}</span>
                                        </div>
                                        <div className="saima-detail">
                                            <span className="saima-detail-label">👥 Participants</span>
                                            <span className="saima-detail-value">{event.participants}</span>
                                        </div>
                                    </div>
                                    <div className="saima-event-actions">
                                        <button
                                            className="saima-btn saima-btn-primary"
                                            onClick={() => navigate(`/events/${event.id}`)}
                                        >
                                            Register Now
                                        </button>
                                        <button
                                            className="saima-btn saima-btn-outline"
                                            onClick={() => navigate(`/events/${event.id}`)}
                                        >
                                            View Details
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="saima-cta-section">
                <div className="container">
                    <div className="saima-cta-content">
                        <div className="saima-cta-badge">Visit Today</div>
                        <h2>Experience Premium Shopping</h2>
                        <p>Discover why Saima Mall is the preferred destination for luxury shopping, dining, and entertainment</p>
                        <div className="saima-cta-actions">
                            <button
                                className="saima-btn saima-btn-primary saima-btn-large"
                                onClick={() => navigate("/visit")}
                            >
                                Plan Your Visit
                            </button>
                            <button
                                className="saima-btn saima-btn-secondary saima-btn-large"
                                onClick={() => navigate("/stores")}
                            >
                                Browse All Stores
                            </button>
                        </div>
                    </div>
                </div>
            </section>

        
        </div>
    );
}