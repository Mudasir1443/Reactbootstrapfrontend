 import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import './Parking.css';

export default function Parking() {
    const navigate = useNavigate();
    const [selectedZone, setSelectedZone] = useState(null);
    const [vehicleType, setVehicleType] = useState("car");

    const parkingZones = [
        {
            id: 1,
            name: "North Parking",
            description: "Main entrance parking with direct mall access",
            totalSpots: 450,
            availableSpots: 125,
            floor: "Ground Floor",
            image: "https://images.unsplash.com/photo-1556740750-e6eacbf6cb4f?w=600&h=400&fit=crop&auto=format",
            features: ["Direct Mall Access", "Elevators", "Security Cameras", "Wide Spaces"],
            distance: "Closest to Mall",
            status: "Moderate"
        },
        {
            id: 2,
            name: "South Parking",
            description: "Covered parking with family-friendly facilities",
            totalSpots: 380,
            availableSpots: 85,
            floor: "Basement 1",
            image: "https://images.unsplash.com/photo-1547869850-3f91eed35477?w=600&h=400&fit=crop&auto=format",
            features: ["Covered Parking", "Family Parking", "Shopping Cart Access", "24/7 Security"],
            distance: "2 min walk",
            status: "Busy"
        },
        {
            id: 3,
            name: "East Parking",
            description: "Premium parking with valet service option",
            totalSpots: 200,
            availableSpots: 45,
            floor: "Ground Floor",
            image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=600&h=400&fit=crop&auto=format",
            features: ["Valet Service", "Premium Spaces", "Car Wash Service", "EV Charging"],
            distance: "Premium Zone",
            status: "Limited"
        },
        {
            id: 4,
            name: "West Parking",
            description: "Multi-level parking with ample space",
            totalSpots: 600,
            availableSpots: 320,
            floor: "Levels 1-3",
            image: "https://images.unsplash.com/photo-1560518888-4f2f1b3b3a5c?w=600&h=400&fit=crop&auto=format",
            features: ["Multi-level", "Ample Space", "Easy Exit", "Budget Friendly"],
            distance: "5 min walk",
            status: "Available"
        },
        {
            id: 5,
            name: "VIP Parking",
            description: "Exclusive parking for premium shoppers",
            totalSpots: 50,
            availableSpots: 12,
            floor: "Basement 2",
            image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=600&h=400&fit=crop&auto=format",
            features: ["Exclusive Access", "Covered Parking", "Security Patrol", "Priority Service"],
            distance: "Direct Elevator",
            status: "Premium"
        },
        {
            id: 6,
            name: "Family Parking",
            description: "Extra-wide spaces for families with children",
            totalSpots: 80,
            availableSpots: 25,
            floor: "Ground Floor",
            image: "https://images.unsplash.com/photo-1577702312673-6844b1631d04?w=600&h=400&fit=crop&auto=format",
            features: ["Wider Spaces", "Stroller Access", "Near Entrances", "Family Facilities"],
            distance: "Near Entrance",
            status: "Family"
        }
    ];

    const parkingRates = [
        {
            vehicleType: "Car/SUV",
            firstHour: "₨ 50",
            additionalHours: "₨ 30/hour",
            dailyMax: "₨ 300",
            weekly: "₨ 1,500",
            monthly: "₨ 4,000"
        },
        {
            vehicleType: "Motorcycle",
            firstHour: "₨ 20",
            additionalHours: "₨ 10/hour",
            dailyMax: "₨ 100",
            weekly: "₨ 500",
            monthly: "₨ 1,200"
        },
        {
            vehicleType: "Premium Valet",
            firstHour: "₨ 100",
            additionalHours: "₨ 50/hour",
            dailyMax: "₨ 500",
            weekly: "₨ 2,500",
            monthly: "₨ 6,000"
        }
    ];

    const parkingFeatures = [
        {
            icon: "🅿️",
            title: "2,000+ Parking Spots",
            description: "Ample parking space across multiple zones"
        },
        {
            icon: "🔒",
            title: "24/7 Security",
            description: "CCTV surveillance and security patrols"
        },
        {
            icon: "⚡",
            title: "EV Charging",
            description: "Electric vehicle charging stations available"
        },
        {
            icon: "👨‍👩‍👧‍👦",
            title: "Family Parking",
            description: "Wider spaces for families with children"
        },
        {
            icon: "♿",
            title: "Accessible Parking",
            description: "Dedicated spots for people with disabilities"
        },
        {
            icon: "🚗",
            title: "Valet Service",
            description: "Premium valet parking service available"
        }
    ];

    const parkingTips = [
        {
            tip: "Remember your parking zone and spot number",
            icon: "📝"
        },
        {
            tip: "Take a photo of your parking location",
            icon: "📸"
        },
        {
            tip: "Use the mall app to find your car later",
            icon: "📱"
        },
        {
            tip: "Keep your parking ticket safe",
            icon: "🎫"
        },
        {
            tip: "Check closing times for overnight parking",
            icon: "⏰"
        },
        {
            tip: "Report any issues to security immediately",
            icon: "🚨"
        }
    ];

    const realTimeAvailability = {
        totalSpots: 2000,
        availableSpots: 765,
        updated: "2 minutes ago"
    };

    const getStatusColor = (status) => {
        switch (status) {
            case "Available": return "#10b981";
            case "Moderate": return "#f59e0b";
            case "Busy": return "#ef4444";
            case "Limited": return "#dc2626";
            case "Premium": return "#2563eb";
            case "Family": return "#8b5cf6";
            default: return "#6b7280";
        }
    };

    const calculateAvailability = (available, total) => {
        return Math.round((available / total) * 100);
    };

    return (
        <div className="saima-parking-page">
            {/* Hero Section */}
            <section className="saima-parking-hero">
                <div className="container">
                    <div className="saima-parking-hero-content">
                        <h1 className="saima-parking-title">Parking at Saima Mall</h1>
                        <p className="saima-parking-subtitle">
                            Convenient, secure, and ample parking with 2,000+ spots. 
                            Real-time availability and multiple parking options for your comfort.
                        </p>
                        
                        {/* Real-time Availability */}
                        <div className="saima-realtime-availability">
                            <div className="saima-availability-card">
                                <div className="saima-availability-header">
                                    <h3>Real-time Parking Availability</h3>
                                    <span className="saima-updated">Updated {realTimeAvailability.updated}</span>
                                </div>
                                <div className="saima-availability-stats">
                                    <div className="saima-availability-stat">
                                        <div className="saima-stat-value">{realTimeAvailability.availableSpots}</div>
                                        <div className="saima-stat-label">Available Spots</div>
                                    </div>
                                    <div className="saima-availability-stat">
                                        <div className="saima-stat-value">{realTimeAvailability.totalSpots}</div>
                                        <div className="saima-stat-label">Total Capacity</div>
                                    </div>
                                    <div className="saima-availability-stat">
                                        <div className="saima-stat-value">
                                            {Math.round((realTimeAvailability.availableSpots / realTimeAvailability.totalSpots) * 100)}%
                                        </div>
                                        <div className="saima-stat-label">Availability</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="saima-parking-actions">
                            <button
                                className="saima-btn saima-btn-primary"
                                onClick={() => navigate('/parking/booking')}
                            >
                                Pre-book Parking
                            </button>
                            <button
                                className="saima-btn saima-btn-secondary"
                                onClick={() => navigate('/parking/map')}
                            >
                                View Parking Map
                            </button>
                        </div>
                    </div>
                </div>
                <div className="saima-parking-hero-image">
                    <img 
                        src="https://images.unsplash.com/photo-1547869850-3f91eed35477?w=1200&h=500&fit=crop&auto=format" 
                        alt="Saima Mall Parking" 
                    />
                </div>
            </section>

            {/* Parking Zones */}
            <section className="saima-parking-zones">
                <div className="container">
                    <div className="saima-section-header">
                        <h2>Parking Zones</h2>
                        <p>Choose the parking zone that suits your needs</p>
                    </div>

                    {/* Vehicle Type Selector */}
                    <div className="saima-vehicle-selector">
                        <h3>Select Vehicle Type:</h3>
                        <div className="saima-vehicle-options">
                            <button
                                className={`saima-vehicle-option ${vehicleType === "car" ? "active" : ""}`}
                                onClick={() => setVehicleType("car")}
                            >
                                🚗 Car/SUV
                            </button>
                            <button
                                className={`saima-vehicle-option ${vehicleType === "motorcycle" ? "active" : ""}`}
                                onClick={() => setVehicleType("motorcycle")}
                            >
                                🏍️ Motorcycle
                            </button>
                            <button
                                className={`saima-vehicle-option ${vehicleType === "valet" ? "active" : ""}`}
                                onClick={() => setVehicleType("valet")}
                            >
                                🎩 Valet Service
                            </button>
                        </div>
                    </div>

                    <div className="saima-parking-grid">
                        {parkingZones.map((zone) => (
                            <div 
                                key={zone.id} 
                                className={`saima-parking-card ${selectedZone === zone.id ? "selected" : ""}`}
                                onClick={() => setSelectedZone(zone.id)}
                            >
                                <div className="saima-parking-image">
                                    <img src={zone.image} alt={zone.name} />
                                    <div className="saima-parking-badge">
                                        <span style={{ backgroundColor: getStatusColor(zone.status) }}>
                                            {zone.status}
                                        </span>
                                    </div>
                                    <div className="saima-availability-badge">
                                        <span>{zone.availableSpots} spots available</span>
                                    </div>
                                </div>
                                <div className="saima-parking-info">
                                    <h3>{zone.name}</h3>
                                    <p>{zone.description}</p>
                                    
                                    <div className="saima-parking-details">
                                        <div className="saima-parking-floor">
                                            <span>📍</span>
                                            {zone.floor}
                                        </div>
                                        <div className="saima-parking-distance">
                                            <span>🚶‍♂️</span>
                                            {zone.distance}
                                        </div>
                                    </div>

                                    {/* Availability Bar */}
                                    <div className="saima-availability-bar">
                                        <div className="saima-availability-info">
                                            <span>Availability: {zone.availableSpots}/{zone.totalSpots}</span>
                                            <span>{calculateAvailability(zone.availableSpots, zone.totalSpots)}%</span>
                                        </div>
                                        <div className="saima-availability-progress">
                                            <div 
                                                className="saima-availability-fill"
                                                style={{ 
                                                    width: `${calculateAvailability(zone.availableSpots, zone.totalSpots)}%`,
                                                    backgroundColor: getStatusColor(zone.status)
                                                }}
                                            ></div>
                                        </div>
                                    </div>

                                    <div className="saima-parking-features">
                                        <strong>Features:</strong>
                                        <div className="saima-features-list">
                                            {zone.features.map((feature, index) => (
                                                <span key={index} className="saima-feature-tag">{feature}</span>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="saima-parking-actions">
                                        <button
                                            className="saima-btn saima-btn-primary"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                navigate(`/parking/zone/${zone.id}`);
                                            }}
                                        >
                                            View Details
                                        </button>
                                        <button
                                            className="saima-btn saima-btn-outline"
                                            onClick={(e) => {
                                                e.stopPropagation();
                                                navigate('/parking/booking');
                                            }}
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

            {/* Parking Rates */}
            <section className="saima-parking-rates">
                <div className="container">
                    <div className="saima-section-header">
                        <h2>Parking Rates</h2>
                        <p>Affordable and flexible parking options</p>
                    </div>
                    <div className="saima-rates-table">
                        <div className="saima-rates-header">
                            <div>Vehicle Type</div>
                            <div>First Hour</div>
                            <div>Additional Hours</div>
                            <div>Daily Maximum</div>
                            <div>Weekly Pass</div>
                            <div>Monthly Pass</div>
                        </div>
                        {parkingRates.map((rate, index) => (
                            <div key={index} className="saima-rate-row">
                                <div className="saima-vehicle-type">{rate.vehicleType}</div>
                                <div className="saima-rate-price">{rate.firstHour}</div>
                                <div className="saima-rate-price">{rate.additionalHours}</div>
                                <div className="saima-rate-price">{rate.dailyMax}</div>
                                <div className="saima-rate-price">{rate.weekly}</div>
                                <div className="saima-rate-price">{rate.monthly}</div>
                            </div>
                        ))}
                    </div>
                    
                    <div className="saima-parking-note">
                        <p>💡 <strong>Note:</strong> First 30 minutes are free for all vehicles. Lost tickets incur a full day charge.</p>
                    </div>
                </div>
            </section>

            {/* Parking Features */}
            <section className="saima-parking-features-section">
                <div className="container">
                    <div className="saima-section-header">
                        <h2>Parking Features & Amenities</h2>
                        <p>Premium facilities for your convenience and safety</p>
                    </div>
                    <div className="saima-features-grid">
                        {parkingFeatures.map((feature, index) => (
                            <div key={index} className="saima-feature-card">
                                <div className="saima-feature-icon">{feature.icon}</div>
                                <h3>{feature.title}</h3>
                                <p>{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Parking Tips */}
            <section className="saima-parking-tips">
                <div className="container">
                    <div className="saima-section-header">
                        <h2>Parking Tips & Guidelines</h2>
                        <p>Helpful information for a smooth parking experience</p>
                    </div>
                    <div className="saima-tips-grid">
                        {parkingTips.map((tip, index) => (
                            <div key={index} className="saima-tip-card">
                                <div className="saima-tip-icon">{tip.icon}</div>
                                <p>{tip.tip}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Additional Services */}
            <section className="saima-parking-services">
                <div className="container">
                    <div className="saima-section-header">
                        <h2>Additional Services</h2>
                        <p>Enhance your parking experience with our premium services</p>
                    </div>
                    <div className="saima-services-grid">
                        <div className="saima-service-card">
                            <div className="saima-service-icon">🚗</div>
                            <h3>Valet Parking</h3>
                            <p>Let our professional valets park your car. Available at East and VIP parking zones.</p>
                            <div className="saima-service-price">Starting at ₨ 100/hour</div>
                            <button className="saima-btn saima-btn-outline">Book Valet</button>
                        </div>
                        <div className="saima-service-card">
                            <div className="saima-service-icon">⚡</div>
                            <h3>EV Charging</h3>
                            <p>Fast charging stations for electric vehicles. Located in East and VIP parking zones.</p>
                            <div className="saima-service-price">₨ 50/hour charging</div>
                            <button className="saima-btn saima-btn-outline">Reserve Charger</button>
                        </div>
                        <div className="saima-service-card">
                            <div className="saima-service-icon">🧼</div>
                            <h3>Car Wash</h3>
                            <p>Professional car wash service while you shop. Available at East parking zone.</p>
                            <div className="saima-service-price">From ₨ 500</div>
                            <button className="saima-btn saima-btn-outline">Schedule Wash</button>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="saima-parking-cta">
                <div className="container">
                    <div className="saima-parking-cta-content">
                        <h2>Need Help Finding Parking?</h2>
                        <p>Download our mall app for real-time parking guidance and spot reservation</p>
                        <div className="saima-parking-cta-actions">
                            <button
                                className="saima-btn saima-btn-primary"
                                onClick={() => navigate('/parking/booking')}
                            >
                                Pre-book Your Spot
                            </button>
                            <button
                                className="saima-btn saima-btn-secondary"
                                onClick={() => navigate('/app-download')}
                            >
                                Download App
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}