import React from "react";
import { useNavigate } from "react-router-dom";
import './Entertainment.css';

export default function Entertainment() {
    const navigate = useNavigate();

    const entertainmentCategories = [
        {
            id: 1,
            title: "Cinema & Movies",
            description: "State-of-the-art movie theaters with IMAX and 4D experiences",
            venues: 3,
            image: "https://images.unsplash.com/photo-1489599809505-7c8e4518cec8?w=600&h=400&fit=crop&auto=format",
            featured: ["IMAX Theater", "4D Cinema", "VIP Lounge"],
            floor: "Fifth Floor",
            priceRange: "$$"
        },
        {
            id: 2,
            title: "Gaming Zone",
            description: "Latest video games, VR experiences, and interactive gaming",
            venues: 2,
            image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=600&h=400&fit=crop&auto=format",
            featured: ["VR Arena", "Racing Simulators", "Arcade Games"],
            floor: "Fourth Floor",
            priceRange: "$$"
        },
        {
            id: 3,
            title: "Kids Play Area",
            description: "Safe and fun play zones for children of all ages",
            venues: 4,
            image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600&h=400&fit=crop&auto=format",
            featured: ["Soft Play", "Educational Games", "Supervised Activities"],
            floor: "Third Floor",
            priceRange: "$"
        },
        {
            id: 4,
            title: "Bowling & Billiards",
            description: "Professional bowling lanes and premium billiards tables",
            venues: 2,
            image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&h=400&fit=crop&auto=format",
            featured: ["Bowling Lanes", "Snooker Tables", "Sports Bar"],
            floor: "Fourth Floor",
            priceRange: "$$$"
        },
        {
            id: 5,
            title: "Live Events",
            description: "Concert hall and event space for live performances",
            venues: 1,
            image: "https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=600&h=400&fit=crop&auto=format",
            featured: ["Concert Hall", "Comedy Shows", "Cultural Events"],
            floor: "Sixth Floor",
            priceRange: "$$$$"
        },
        {
            id: 6,
            title: "Virtual Reality",
            description: "Immersive VR experiences and interactive simulations",
            venues: 2,
            image: "https://images.unsplash.com/photo-1592478411213-6153e4ebc696?w=600&h=400&fit=crop&auto=format",
            featured: ["VR Games", "Simulation Rides", "Interactive Shows"],
            floor: "Fourth Floor",
            priceRange: "$$$"
        }
    ];

    const featuredAttractions = [
        {
            name: "IMAX Theater",
            type: "Cinema Experience",
            description: "Largest IMAX screen in the city with Dolby Atmos sound system",
            image: "https://images.unsplash.com/photo-1489599809505-7c8e4518cec8?w=400&h=300&fit=crop&auto=format",
            rating: "4.9",
            timing: "10AM - 2AM",
            special: "3D & 4D Movies"
        },
        {
            name: "VR Adventure Zone",
            type: "Virtual Reality",
            description: "Cutting-edge VR experiences with motion platforms and haptic feedback",
            image: "https://images.unsplash.com/photo-1592478411213-6153e4ebc696?w=400&h=300&fit=crop&auto=format",
            rating: "4.8",
            timing: "11AM - 11PM",
            special: "Multiplayer VR Games"
        },
        {
            name: "Kids Wonderland",
            type: "Children's Play Area",
            description: "Massive indoor playground with supervised activities and educational games",
            image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=300&fit=crop&auto=format",
            rating: "4.7",
            timing: "9AM - 9PM",
            special: "Parent Supervision Area"
        },
        {
            name: "Strike Bowling",
            type: "Bowling & Entertainment",
            description: "Premium bowling lanes with cosmic bowling and luxury lounge",
            image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=300&fit=crop&auto=format",
            rating: "4.6",
            timing: "12PM - 1AM",
            special: "Cosmic Bowling Nights"
        }
    ];

    const entertainmentBenefits = [
        {
            icon: "🎬",
            title: "Multiple Cinemas",
            description: "3 premium theaters including IMAX and 4D experiences"
        },
        {
            icon: "🎮",
            title: "Gaming Paradise",
            description: "Latest video games, VR, and arcade entertainment"
        },
        {
            icon: "👨‍👩‍👧‍👦",
            title: "Family Friendly",
            description: "Activities for all age groups from kids to adults"
        },
        {
            icon: "⭐",
            title: "Premium Facilities",
            description: "State-of-the-art equipment and comfortable seating"
        },
        {
            icon: "🎯",
            title: "Variety of Options",
            description: "From bowling to live events and virtual reality"
        },
        {
            icon: "🎁",
            title: "Special Packages",
            description: "Family bundles and group discounts available"
        }
    ];

    const upcomingEvents = [
        {
            title: "Weekend Magic Show",
            date: "Every Saturday",
            time: "4:00 PM - 5:30 PM",
            location: "Event Hall",
            price: "Free",
            ageGroup: "All Ages",
            image: "https://images.unsplash.com/photo-1574267432553-4b4628081c31?w=300&h=200&fit=crop&auto=format"
        },
        {
            title: "Cosmic Bowling Night",
            date: "Friday Nights",
            time: "8:00 PM - 1:00 AM",
            location: "Strike Bowling",
            price: "$$",
            ageGroup: "16+",
            image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=300&h=200&fit=crop&auto=format"
        },
        {
            title: "VR Gaming Tournament",
            date: "Monthly Competition",
            time: "2:00 PM - 6:00 PM",
            location: "VR Adventure Zone",
            price: "$$$",
            ageGroup: "12+",
            image: "https://images.unsplash.com/photo-1593305841991-05c297ba4575?w=300&h=200&fit=crop&auto=format"
        },
        {
            title: "Kids Craft Workshop",
            date: "Every Sunday",
            time: "11:00 AM - 1:00 PM",
            location: "Kids Wonderland",
            price: "$",
            ageGroup: "3-10 Years",
            image: "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?w=300&h=200&fit=crop&auto=format"
        }
    ];

    const membershipPlans = [
        {
            name: "Basic Pass",
            price: "₨ 1,500",
            duration: "month",
            features: [
                "10% off cinema tickets",
                "5% off gaming zone",
                "Free kids entry once a month",
                "Priority booking"
            ],
            popular: false
        },
        {
            name: "Family Pack",
            price: "₨ 4,000",
            duration: "month",
            features: [
                "15% off all entertainment",
                "2 free cinema tickets monthly",
                "Unlimited kids play area",
                "VIP event access",
                "Complimentary parking"
            ],
            popular: true
        },
        {
            name: "Premium Elite",
            price: "₨ 8,000",
            duration: "month",
            features: [
                "20% off all activities",
                "4 free cinema tickets monthly",
                "Unlimited VR sessions",
                "Private event booking",
                "Personal concierge",
                "Exclusive member events"
            ],
            popular: false
        }
    ];

    return (
        <div className="saima-entertainment-page">
            {/* Hero Section */}
            <section className="saima-entertainment-hero">
                <div className="container">
                    <div className="saima-entertainment-hero-content">
                        <h1 className="saima-entertainment-title">Entertainment at Saima Mall</h1>
                        <p className="saima-entertainment-subtitle">
                            Discover endless fun and excitement with our premium entertainment facilities. 
                            From cutting-edge cinemas to immersive gaming experiences, create unforgettable memories.
                        </p>
                        <div className="saima-entertainment-stats">
                            <div className="saima-entertainment-stat">
                                <h3>15+</h3>
                                <p>Entertainment Venues</p>
                            </div>
                            <div className="saima-entertainment-stat">
                                <h3>6</h3>
                                <p>Activity Categories</p>
                            </div>
                            <div className="saima-entertainment-stat">
                                <h3>5000+</h3>
                                <p>Daily Visitors</p>
                            </div>
                            <div className="saima-entertainment-stat">
                                <h3>12</h3>
                                <p>Hours Daily</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="saima-entertainment-hero-image">
                    <img 
                        src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1200&h=500&fit=crop&auto=format" 
                        alt="Saima Mall Entertainment" 
                    />
                </div>
            </section>

            {/* Entertainment Categories */}
            <section className="saima-entertainment-categories">
                <div className="container">
                    <div className="saima-section-header">
                        <h2>Entertainment Categories</h2>
                        <p>Explore our diverse range of entertainment options</p>
                    </div>
                    <div className="saima-entertainment-grid">
                        {entertainmentCategories.map((category) => (
                            <div key={category.id} className="saima-entertainment-card">
                                <div className="saima-entertainment-image">
                                    <img src={category.image} alt={category.title} />
                                    <div className="saima-entertainment-overlay">
                                        <div className="saima-entertainment-content">
                                            <button
                                                className="saima-btn saima-btn-explore"
                                                onClick={() => navigate(`/entertainment/${category.id}`)}
                                            >
                                                Explore Now
                                            </button>
                                        </div>
                                    </div>
                                    <div className="saima-entertainment-badge">
                                        <span>{category.venues} Venues</span>
                                    </div>
                                    <div className="saima-price-badge">
                                        <span>{category.priceRange}</span>
                                    </div>
                                </div>
                                <div className="saima-entertainment-info">
                                    <h3>{category.title}</h3>
                                    <p>{category.description}</p>
                                    <div className="saima-entertainment-details">
                                        <div className="saima-entertainment-floor">
                                            <span>📍</span>
                                            {category.floor}
                                        </div>
                                        <div className="saima-entertainment-features">
                                            <strong>Featured:</strong>
                                            <div className="saima-features-list">
                                                {category.featured.map((feature, index) => (
                                                    <span key={index} className="saima-feature-tag">{feature}</span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                    <button
                                        className="saima-btn saima-btn-outline"
                                        onClick={() => navigate(`/entertainment/${category.id}`)}
                                    >
                                        View Details
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Attractions */}
            <section className="saima-featured-attractions">
                <div className="container">
                    <div className="saima-section-header">
                        <h2>Featured Attractions</h2>
                        <p>Don't miss these amazing entertainment experiences</p>
                    </div>
                    <div className="saima-attractions-grid">
                        {featuredAttractions.map((attraction, index) => (
                            <div key={index} className="saima-attraction-card">
                                <div className="saima-attraction-image">
                                    <img src={attraction.image} alt={attraction.name} />
                                    <div className="saima-attraction-rating">
                                        <span>⭐ {attraction.rating}</span>
                                    </div>
                                </div>
                                <div className="saima-attraction-content">
                                    <div className="saima-attraction-type">{attraction.type}</div>
                                    <h3>{attraction.name}</h3>
                                    <p>{attraction.description}</p>
                                    <div className="saima-attraction-details">
                                        <div className="saima-attraction-timing">
                                            <span>🕒 {attraction.timing}</span>
                                        </div>
                                        <div className="saima-attraction-special">
                                            <span>🎯 {attraction.special}</span>
                                        </div>
                                    </div>
                                    <div className="saima-attraction-actions">
                                        <button
                                            className="saima-btn saima-btn-primary"
                                            onClick={() => navigate(`/attractions/${attraction.name.toLowerCase().replace(/\s+/g, '-')}`)}
                                        >
                                            Book Now
                                        </button>
                                        <button
                                            className="saima-btn saima-btn-outline"
                                            onClick={() => navigate('/entertainment/packages')}
                                        >
                                            View Packages
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Upcoming Events */}
            <section className="saima-events-section">
                <div className="container">
                    <div className="saima-section-header">
                        <h2>Upcoming Events</h2>
                        <p>Join us for exciting events and special activities</p>
                    </div>
                    <div className="saima-events-grid">
                        {upcomingEvents.map((event, index) => (
                            <div key={index} className="saima-event-card">
                                <div className="saima-event-image">
                                    <img src={event.image} alt={event.title} />
                                </div>
                                <div className="saima-event-content">
                                    <h3>{event.title}</h3>
                                    <div className="saima-event-details">
                                        <div className="saima-event-date">
                                            <span>📅 {event.date}</span>
                                        </div>
                                        <div className="saima-event-time">
                                            <span>🕒 {event.time}</span>
                                        </div>
                                        <div className="saima-event-location">
                                            <span>📍 {event.location}</span>
                                        </div>
                                        <div className="saima-event-age">
                                            <span>👥 {event.ageGroup}</span>
                                        </div>
                                    </div>
                                    <div className="saima-event-price">
                                        <span>{event.price}</span>
                                    </div>
                                    <button
                                        className="saima-btn saima-btn-primary"
                                        onClick={() => navigate('/events/register')}
                                    >
                                        Register Now
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Membership Plans */}
            <section className="saima-membership-section">
                <div className="container">
                    <div className="saima-section-header">
                        <h2>Entertainment Membership</h2>
                        <p>Get exclusive benefits with our membership plans</p>
                    </div>
                    <div className="saima-membership-grid">
                        {membershipPlans.map((plan, index) => (
                            <div key={index} className={`saima-membership-card ${plan.popular ? 'saima-popular' : ''}`}>
                                {plan.popular && <div className="saima-popular-badge">Most Popular</div>}
                                <div className="saima-membership-header">
                                    <h3>{plan.name}</h3>
                                    <div className="saima-membership-price">
                                        <span className="saima-price">{plan.price}</span>
                                        <span className="saima-duration">/{plan.duration}</span>
                                    </div>
                                </div>
                                <div className="saima-membership-features">
                                    {plan.features.map((feature, featureIndex) => (
                                        <div key={featureIndex} className="saima-feature-item">
                                            <span>✓</span>
                                            <span>{feature}</span>
                                        </div>
                                    ))}
                                </div>
                                <button
                                    className={`saima-btn ${plan.popular ? 'saima-btn-primary' : 'saima-btn-outline'}`}
                                    onClick={() => navigate('/membership/signup')}
                                >
                                    Get Started
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Entertainment Benefits */}
            <section className="saima-entertainment-benefits">
                <div className="container">
                    <div className="saima-section-header">
                        <h2>Why Choose Our Entertainment?</h2>
                        <p>Premium experiences with unmatched quality and service</p>
                    </div>
                    <div className="saima-benefits-grid">
                        {entertainmentBenefits.map((benefit, index) => (
                            <div key={index} className="saima-benefit-card">
                                <div className="saima-benefit-icon">{benefit.icon}</div>
                                <h3>{benefit.title}</h3>
                                <p>{benefit.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="saima-entertainment-cta">
                <div className="container">
                    <div className="saima-entertainment-cta-content">
                        <h2>Ready for Fun?</h2>
                        <p>Book your entertainment experience today and create unforgettable memories</p>
                        <div className="saima-entertainment-cta-actions">
                            <button
                                className="saima-btn saima-btn-primary"
                                onClick={() => navigate('/entertainment/booking')}
                            >
                                Book Now
                            </button>
                            <button
                                className="saima-btn saima-btn-secondary"
                                onClick={() => navigate('/entertainment/packages')}
                            >
                                View Packages
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}