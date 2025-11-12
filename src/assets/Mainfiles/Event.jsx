import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import './Event.css';

export default function Events() {
    const navigate = useNavigate();
    const [activeCategory, setActiveCategory] = useState("all");
    const [selectedDate, setSelectedDate] = useState("all");

    const eventCategories = [
        { id: "all", name: "All Events", icon: "🎪" },
        { id: "music", name: "Music & Concerts", icon: "🎵" },
        { id: "family", name: "Family & Kids", icon: "👨‍👩‍👧‍👦" },
        { id: "cultural", name: "Cultural", icon: "🎭" },
        { id: "shopping", name: "Shopping Events", icon: "🛍️" },
        { id: "food", name: "Food Festival", icon: "🍕" },
        { id: "sports", name: "Sports & Fitness", icon: "⚽" },
        { id: "workshops", name: "Workshops", icon: "🎓" }
    ];

    const upcomingEvents = [
        {
            id: 1,
            title: "Summer Music Festival",
            category: "music",
            date: "2024-06-15",
            time: "7:00 PM - 11:00 PM",
            location: "Central Atrium",
            description: "Live performances by top artists with food stalls and entertainment",
            image: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=600&h=400&fit=crop&auto=format",
            price: "₨ 1,500",
            ageGroup: "All Ages",
            featured: true,
            ticketsAvailable: 45,
            totalTickets: 500,
            organizer: "Saima Mall Events"
        },
        {
            id: 2,
            title: "Kids Art & Craft Workshop",
            category: "family",
            date: "2024-06-08",
            time: "10:00 AM - 12:00 PM",
            location: "Kids Zone",
            description: "Creative workshop for children aged 5-12 with professional instructors",
            image: "https://images.unsplash.com/photo-1549638441-b787d2e11f14?w=600&h=400&fit=crop&auto=format",
            price: "₨ 500",
            ageGroup: "5-12 Years",
            featured: true,
            ticketsAvailable: 12,
            totalTickets: 30,
            organizer: "Creative Kids Academy"
        },
        {
            id: 3,
            title: "Food & Wine Festival",
            category: "food",
            date: "2024-06-22",
            time: "6:00 PM - 10:00 PM",
            location: "Food Court & Outdoor Area",
            description: "Gourmet food tasting from 20+ restaurants with live cooking demonstrations",
            image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&h=400&fit=crop&auto=format",
            price: "₨ 2,000",
            ageGroup: "18+",
            featured: true,
            ticketsAvailable: 89,
            totalTickets: 300,
            organizer: "Saima Culinary Team"
        },
        {
            id: 4,
            title: "Yoga & Wellness Day",
            category: "sports",
            date: "2024-06-10",
            time: "8:00 AM - 11:00 AM",
            location: "Rooftop Garden",
            description: "Morning yoga session with certified instructors and wellness workshops",
            image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&h=400&fit=crop&auto=format",
            price: "Free",
            ageGroup: "16+",
            featured: false,
            ticketsAvailable: 25,
            totalTickets: 50,
            organizer: "Wellness Center"
        },
        {
            id: 5,
            title: "Cultural Dance Performance",
            category: "cultural",
            date: "2024-06-18",
            time: "6:30 PM - 8:30 PM",
            location: "Main Stage",
            description: "Traditional dance performances from different regions of Pakistan",
            image: "https://images.unsplash.com/photo-1547036967-23f11daca88c?w=600&h=400&fit=crop&auto=format",
            price: "₨ 800",
            ageGroup: "All Ages",
            featured: false,
            ticketsAvailable: 156,
            totalTickets: 400,
            organizer: "Cultural Society"
        },
        {
            id: 6,
            title: "Mega Sale Weekend",
            category: "shopping",
            date: "2024-06-14",
            time: "10:00 AM - 10:00 PM",
            location: "All Stores",
            description: "Biggest sale of the season with discounts up to 70% across all stores",
            image: "https://images.unsplash.com/photo-1607082350899-7e105aa886ae?w=600&h=400&fit=crop&auto=format",
            price: "Free Entry",
            ageGroup: "All Ages",
            featured: false,
            ticketsAvailable: null,
            totalTickets: null,
            organizer: "Saima Mall"
        },
        {
            id: 7,
            title: "Fashion Show Extravaganza",
            category: "cultural",
            date: "2024-06-25",
            time: "8:00 PM - 10:00 PM",
            location: "Fashion Court",
            description: "Latest fashion trends from top designers with live runway show",
            image: "https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?w=600&h=400&fit=crop&auto=format",
            price: "₨ 1,200",
            ageGroup: "16+",
            featured: true,
            ticketsAvailable: 67,
            totalTickets: 200,
            organizer: "Fashion Council"
        },
        {
            id: 8,
            title: "Tech & Gadgets Expo",
            category: "workshops",
            date: "2024-06-29",
            time: "11:00 AM - 7:00 PM",
            location: "Exhibition Hall",
            description: "Latest technology showcase with hands-on workshops and expert talks",
            image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&h=400&fit=crop&auto=format",
            price: "₨ 300",
            ageGroup: "All Ages",
            featured: false,
            ticketsAvailable: 234,
            totalTickets: 500,
            organizer: "Tech Innovators"
        }
    ];

    const featuredEvents = upcomingEvents.filter(event => event.featured);
    
    const regularEvents = upcomingEvents.filter(event => !event.featured);

    const dateFilters = [
        { id: "all", label: "All Dates" },
        { id: "week", label: "This Week" },
        { id: "weekend", label: "This Weekend" },
        { id: "month", label: "This Month" }
    ];

    const eventStats = [
        {
            number: "50+",
            label: "Events Monthly"
        },
        {
            number: "10,000+",
            label: "Attendees"
        },
        {
            number: "25+",
            label: "Event Partners"
        },
        {
            number: "5",
            label: "Event Spaces"
        }
    ];

    const eventSpaces = [
        {
            name: "Central Atrium",
            capacity: "500 people",
            features: ["Stage Setup", "Sound System", "Lighting", "Seating"],
            image: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=400&h=300&fit=crop&auto=format"
        },
        {
            name: "Rooftop Garden",
            capacity: "200 people",
            features: ["Open Air", "Garden Setting", "City Views", "Natural Light"],
            image: "https://images.unsplash.com/photo-1494522358652-f30e61ad16d7?w=400&h=300&fit=crop&auto=format"
        },
        {
            name: "Exhibition Hall",
            capacity: "300 people",
            features: ["Modular Space", "Exhibition Booths", "Power Outlets", "WiFi"],
            image: "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=400&h=300&fit=crop&auto=format"
        },
        {
            name: "Fashion Court",
            capacity: "150 people",
            features: ["Runway", "Dressing Rooms", "VIP Area", "Professional Lighting"],
            image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop&auto=format"
        }
    ];

    const filteredEvents = upcomingEvents.filter(event => {
        const categoryMatch = activeCategory === "all" || event.category === activeCategory;
        // For demo purposes, we'll just return all events regardless of date filter
        return categoryMatch;
    });

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { 
            weekday: 'short', 
            month: 'short', 
            day: 'numeric' 
        });
    };

    const calculateAvailabilityPercentage = (available, total) => {
        if (!available || !total) return 100;
        return Math.round((available / total) * 100);
    };

    return (
        <div className="saima-events-page">
            {/* Hero Section */}
            <section className="saima-events-hero">
                <div className="container">
                    <div className="saima-events-hero-content">
                        <h1 className="saima-events-title">Events at Saima Mall</h1>
                        <p className="saima-events-subtitle">
                            Experience unforgettable moments with our diverse events lineup. 
                            From music festivals to family workshops, there's always something exciting happening.
                        </p>
                        
                        <div className="saima-events-stats">
                            {eventStats.map((stat, index) => (
                                <div key={index} className="saima-events-stat">
                                    <h3>{stat.number}</h3>
                                    <p>{stat.label}</p>
                                </div>
                            ))}
                        </div>

                        <div className="saima-events-actions">
                            <button
                                className="saima-btn saima-btn-primary"
                                onClick={() => navigate('/events/booking')}
                            >
                                Book Tickets
                            </button>
                            <button
                                className="saima-btn saima-btn-secondary"
                                onClick={() => navigate('/events/organize')}
                            >
                                Organize Event
                            </button>
                        </div>
                    </div>
                </div>
                <div className="saima-events-hero-image">
                    <img 
                        src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=1200&h=500&fit=crop&auto=format" 
                        alt="Saima Mall Events" 
                    />
                </div>
            </section>

            {/* Event Categories Filter */}
            <section className="saima-events-filter">
                <div className="container">
                    <div className="saima-filter-section">
                        <h3>Event Categories</h3>
                        <div className="saima-category-filters">
                            {eventCategories.map(category => (
                                <button
                                    key={category.id}
                                    className={`saima-category-filter ${activeCategory === category.id ? 'active' : ''}`}
                                    onClick={() => setActiveCategory(category.id)}
                                >
                                    <span className="saima-category-icon">{category.icon}</span>
                                    <span className="saima-category-name">{category.name}</span>
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="saima-filter-section">
                        <h3>When</h3>
                        <div className="saima-date-filters">
                            {dateFilters.map(filter => (
                                <button
                                    key={filter.id}
                                    className={`saima-date-filter ${selectedDate === filter.id ? 'active' : ''}`}
                                    onClick={() => setSelectedDate(filter.id)}
                                >
                                    {filter.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Featured Events */}
            {featuredEvents.length > 0 && (
                <section className="saima-featured-events">
                    <div className="container">
                        <div className="saima-section-header">
                            <h2>Featured Events</h2>
                            <p>Don't miss these highlighted experiences</p>
                        </div>
                        <div className="saima-featured-grid">
                            {featuredEvents.map(event => (
                                <div key={event.id} className="saima-featured-event-card">
                                    <div className="saima-featured-image">
                                        <img src={event.image} alt={event.title} />
                                        <div className="saima-featured-badge">
                                            <span>Featured</span>
                                        </div>
                                        <div className="saima-event-category">
                                            <span>{eventCategories.find(cat => cat.id === event.category)?.icon}</span>
                                            {eventCategories.find(cat => cat.id === event.category)?.name}
                                        </div>
                                    </div>
                                    <div className="saima-featured-content">
                                        <div className="saima-event-date">
                                            <span>📅 {formatDate(event.date)}</span>
                                            <span>🕒 {event.time}</span>
                                        </div>
                                        <h3>{event.title}</h3>
                                        <p>{event.description}</p>
                                        <div className="saima-event-details">
                                            <div className="saima-event-location">
                                                <span>📍 {event.location}</span>
                                            </div>
                                            <div className="saima-event-age">
                                                <span>👥 {event.ageGroup}</span>
                                            </div>
                                        </div>
                                        <div className="saima-event-price">
                                            <strong>{event.price}</strong>
                                        </div>
                                        {event.ticketsAvailable !== null && (
                                            <div className="saima-ticket-availability">
                                                <div className="saima-availability-bar">
                                                    <div 
                                                        className="saima-availability-fill"
                                                        style={{ 
                                                            width: `${calculateAvailabilityPercentage(event.ticketsAvailable, event.totalTickets)}%` 
                                                        }}
                                                    ></div>
                                                </div>
                                                <span>{event.ticketsAvailable} tickets left</span>
                                            </div>
                                        )}
                                        <div className="saima-featured-actions">
                                            <button
                                                className="saima-btn saima-btn-primary"
                                                onClick={() => navigate(`/events/${event.id}`)}
                                            >
                                                Get Tickets
                                            </button>
                                            <button
                                                className="saima-btn saima-btn-outline"
                                                onClick={() => navigate(`/events/${event.id}/details`)}
                                            >
                                                Learn More
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
            )}

            {/* All Events */}
            <section className="saima-all-events">
                <div className="container">
                    <div className="saima-section-header">
                        <h2>All Upcoming Events</h2>
                        <p>Discover all the exciting events happening at Saima Mall</p>
                    </div>
                    <div className="saima-events-grid">
                        {filteredEvents.map(event => (
                            <div key={event.id} className="saima-event-card">
                                <div className="saima-event-image">
                                    <img src={event.image} alt={event.title} />
                                    <div className="saima-event-category-badge">
                                        {eventCategories.find(cat => cat.id === event.category)?.icon}
                                    </div>
                                </div>
                                <div className="saima-event-content">
                                    <div className="saima-event-meta">
                                        <span className="saima-event-date">{formatDate(event.date)}</span>
                                        <span className="saima-event-time">{event.time}</span>
                                    </div>
                                    <h3>{event.title}</h3>
                                    <p>{event.description}</p>
                                    <div className="saima-event-info">
                                        <div className="saima-event-location">
                                            <span>📍 {event.location}</span>
                                        </div>
                                        <div className="saime-event-organizer">
                                            <span>By {event.organizer}</span>
                                        </div>
                                    </div>
                                    <div className="saima-event-footer">
                                        <div className="saima-event-price">
                                            {event.price}
                                        </div>
                                        <button
                                            className="saima-btn saima-btn-primary"
                                            onClick={() => navigate(`/events/${event.id}`)}
                                        >
                                            Book Now
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Event Spaces */}
            <section className="saima-event-spaces">
                <div className="container">
                    <div className="saima-section-header">
                        <h2>Our Event Spaces</h2>
                        <p>Premium venues for unforgettable experiences</p>
                    </div>
                    <div className="saima-spaces-grid">
                        {eventSpaces.map((space, index) => (
                            <div key={index} className="saima-space-card">
                                <div className="saima-space-image">
                                    <img src={space.image} alt={space.name} />
                                </div>
                                <div className="saima-space-content">
                                    <h3>{space.name}</h3>
                                    <div className="saima-space-capacity">
                                        <span>Capacity: {space.capacity}</span>
                                    </div>
                                    <div className="saima-space-features">
                                        <strong>Features:</strong>
                                        <div className="saima-features-list">
                                            {space.features.map((feature, featureIndex) => (
                                                <span key={featureIndex} className="saima-feature-tag">{feature}</span>
                                            ))}
                                        </div>
                                    </div>
                                    <button
                                        className="saima-btn saima-btn-outline"
                                        onClick={() => navigate('/events/venue-booking')}
                                    >
                                        Book This Space
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Organize Event CTA */}
            <section className="saima-organize-event">
                <div className="container">
                    <div className="saima-organize-content">
                        <div className="saima-organize-text">
                            <h2>Want to Organize an Event?</h2>
                            <p>Host your event at Saima Mall's premium venues. We provide complete event management support.</p>
                            <div className="saima-organize-features">
                                <div className="saima-organize-feature">
                                    <span>✅</span>
                                    <span>Professional Event Planning</span>
                                </div>
                                <div className="saima-organize-feature">
                                    <span>✅</span>
                                    <span>Marketing & Promotion</span>
                                </div>
                                <div className="saima-organize-feature">
                                    <span>✅</span>
                                    <span>Technical Support</span>
                                </div>
                                <div className="saima-organize-feature">
                                    <span>✅</span>
                                    <span>Catering Services</span>
                                </div>
                            </div>
                        </div>
                        <div className="saima-organize-actions">
                            <button
                                className="saima-btn saima-btn-primary"
                                onClick={() => navigate('/events/organize')}
                            >
                                Plan Your Event
                            </button>
                            <button
                                className="saima-btn saima-btn-secondary"
                                onClick={() => navigate('/events/venues')}
                            >
                                View All Venues
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Newsletter Section */}
            <section className="saima-events-newsletter">
                <div className="container">
                    <div className="saima-newsletter-content">
                        <h2>Stay Updated</h2>
                        <p>Subscribe to our newsletter and be the first to know about upcoming events</p>
                        <div className="saima-newsletter-form">
                            <input 
                                type="email" 
                                placeholder="Enter your email address" 
                                className="saima-newsletter-input"
                            />
                            <button className="saima-btn saima-btn-primary">
                                Subscribe
                            </button>
                        </div>
                        <p className="saima-newsletter-note">We respect your privacy. Unsubscribe at any time.</p>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="saima-events-cta">
                <div className="container">
                    <div className="saima-events-cta-content">
                        <h2>Ready to Experience Amazing Events?</h2>
                        <p>Book your tickets now and create unforgettable memories at Saima Mall</p>
                        <div className="saima-events-cta-actions">
                            <button
                                className="saima-btn saima-btn-primary"
                                onClick={() => navigate('/events/booking')}
                            >
                                View All Events
                            </button>
                            <button
                                className="saima-btn saima-btn-secondary"
                                onClick={() => navigate('/events/calendar')}
                            >
                                Event Calendar
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}