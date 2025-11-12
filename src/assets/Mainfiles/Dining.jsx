import React from "react";
import { useNavigate } from "react-router-dom";
import './Dining.css';

export default function DiningServices() {
    const navigate = useNavigate();

    const diningCategories = [
        {
            id: 1,
            title: "Fine Dining",
            description: "Elegant restaurants with gourmet cuisine and premium service",
            restaurants: 12,
            image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop&auto=format",
            featuredRestaurants: ["La Belle Cuisine", "The Royal Grill", "Sapphire", "Ocean View"],
            floor: "Ground Floor",
            priceRange: "$$$$"
        },
        {
            id: 2,
            title: "Casual Dining",
            description: "Comfortable restaurants with diverse menus for everyday dining",
            restaurants: 25,
            image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=600&h=400&fit=crop&auto=format",
            featuredRestaurants: ["Urban Bistro", "Family Kitchen", "The Garden Cafe", "Main Street Diner"],
            floor: "First Floor",
            priceRange: "$$"
        },
        {
            id: 3,
            title: "Fast Food & Quick Bites",
            description: "Quick service restaurants and popular fast-food chains",
            restaurants: 18,
            image: "https://images.unsplash.com/photo-1572802419224-296b0aeee0d9?w=600&h=400&fit=crop&auto=format",
            featuredRestaurants: ["Burger Hub", "Pizza Palace", "Taco Fiesta", "Asian Express"],
            floor: "Second Floor",
            priceRange: "$"
        },
        {
            id: 4,
            title: "Cafés & Coffee Shops",
            description: "Cozy spots for coffee, tea, and light snacks",
            restaurants: 15,
            image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=600&h=400&fit=crop&auto=format",
            featuredRestaurants: ["Starbucks", "Coffee Culture", "Tea Haven", "The Brew House"],
            floor: "Third Floor",
            priceRange: "$"
        },
        {
            id: 5,
            title: "International Cuisine",
            description: "Authentic flavors from around the world",
            restaurants: 20,
            image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=600&h=400&fit=crop&auto=format",
            featuredRestaurants: ["Tokyo Sushi", "Mumbai Masala", "Roma Italian", "Beijing Garden"],
            floor: "Fourth Floor",
            priceRange: "$$$"
        },
        {
            id: 6,
            title: "Desserts & Sweet Treats",
            description: "Indulgent desserts, ice cream, and sweet delicacies",
            restaurants: 10,
            image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=600&h=400&fit=crop&auto=format",
            featuredRestaurants: ["Sweet Paradise", "Gelato World", "Chocolate Factory", "Patisserie Royale"],
            floor: "Fifth Floor",
            priceRange: "$$"
        }
    ];

    const featuredRestaurants = [
        {
            name: "La Belle Cuisine",
            cuisine: "French & Mediterranean",
            description: "Award-winning fine dining with panoramic city views",
            image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop&auto=format",
            rating: "4.9",
            timing: "6PM - 11PM",
            special: "3-Course Set Menu"
        },
        {
            name: "Tokyo Sushi",
            cuisine: "Japanese",
            description: "Authentic sushi and Japanese delicacies prepared by master chefs",
            image: "https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=400&h=300&fit=crop&auto=format",
            rating: "4.8",
            timing: "11AM - 10PM",
            special: "Omakase Experience"
        },
        {
            name: "Urban Bistro",
            cuisine: "International Fusion",
            description: "Modern fusion cuisine in a trendy, relaxed atmosphere",
            image: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400&h=300&fit=crop&auto=format",
            rating: "4.7",
            timing: "10AM - 10PM",
            special: "Weekend Brunch"
        },
        {
            name: "Sweet Paradise",
            cuisine: "Desserts & Pastries",
            description: "Artisanal desserts and handcrafted pastries from around the world",
            image: "https://images.unsplash.com/photo-1563729784474-d77dbb933a9e?w=400&h=300&fit=crop&auto=format",
            rating: "4.9",
            timing: "9AM - 11PM",
            special: "Chocolate Fondue"
        }
    ];

    const diningBenefits = [
        {
            icon: "🍽️",
            title: "50+ Restaurants",
            description: "Diverse culinary experiences from around the world"
        },
        {
            icon: "⭐",
            title: "Award-Winning",
            description: "Multiple restaurants with culinary awards and recognition"
        },
        {
            icon: "🌍",
            title: "International Cuisine",
            description: "Authentic flavors from 15+ different countries"
        },
        {
            icon: "💰",
            title: "Various Price Ranges",
            description: "Options for every budget, from quick bites to fine dining"
        },
        {
            icon: "🕒",
            title: "Extended Hours",
            description: "Open from early morning until late night"
        },
        {
            icon: "🎁",
            title: "Dining Rewards",
            description: "Earn points with every purchase in our loyalty program"
        }
    ];

    const foodCourtInfo = {
        title: "Food Court",
        description: "Our expansive food court offers a diverse selection of quick-service restaurants in a vibrant, family-friendly atmosphere.",
        features: [
            "15+ Quick Service Restaurants",
            "Seating for 500+ Guests",
            "Family Dining Area",
            "Live Cooking Stations",
            "International Food Counters",
            "Comfortable Lounge Areas"
        ],
        image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&h=400&fit=crop&auto=format",
        timing: "10:00 AM - 11:00 PM"
    };

    return (
        <div className="saima-dining-page">
            {/* Hero Section */}
            <section className="saima-dining-hero">
                <div className="container">
                    <div className="saima-dining-hero-content">
                        <h1 className="saima-dining-title">Dining at Saima Mall</h1>
                        <p className="saima-dining-subtitle">
                            Experience culinary excellence with 50+ restaurants offering diverse cuisines, 
                            from fine dining to quick bites, in elegant and comfortable settings.
                        </p>
                        <div className="saima-dining-stats">
                            <div className="saima-dining-stat">
                                <h3>50+</h3>
                                <p>Restaurants</p>
                            </div>
                            <div className="saima-dining-stat">
                                <h3>15+</h3>
                                <p>International Cuisines</p>
                            </div>
                            <div className="saima-dining-stat">
                                <h3>6</h3>
                                <p>Dining Floors</p>
                            </div>
                            <div className="saima-dining-stat">
                                <h3>500+</h3>
                                <p>Seating Capacity</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="saima-dining-hero-image">
                    <img 
                        src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&h=500&fit=crop&auto=format" 
                        alt="Saima Mall Dining" 
                    />
                </div>
            </section>

            {/* Dining Categories */}
            <section className="saima-categories-section">
                <div className="container">
                    <div className="saima-section-header">
                        <h2>Dining Categories</h2>
                        <p>Explore our diverse range of dining experiences</p>
                    </div>
                    <div className="saima-categories-grid">
                        {diningCategories.map((category) => (
                            <div key={category.id} className="saima-category-card">
                                <div className="saima-category-image">
                                    <img src={category.image} alt={category.title} />
                                    <div className="saima-category-overlay">
                                        <div className="saima-category-content">
                                            <button
                                                className="saima-btn saima-btn-explore"
                                                onClick={() => navigate(`/dining/${category.id}`)}
                                            >
                                                View Restaurants
                                            </button>
                                        </div>
                                    </div>
                                    <div className="saima-category-badge">
                                        <span>{category.restaurants} Restaurants</span>
                                    </div>
                                    <div className="saima-price-badge">
                                        <span>{category.priceRange}</span>
                                    </div>
                                </div>
                                <div className="saima-category-info">
                                    <h3>{category.title}</h3>
                                    <p>{category.description}</p>
                                    <div className="saima-category-details">
                                        <div className="saima-category-floor">
                                            <span>📍</span>
                                            {category.floor}
                                        </div>
                                        <div className="saima-category-restaurants">
                                            <strong>Featured Restaurants:</strong>
                                            <div className="saima-restaurants-list">
                                                {category.featuredRestaurants.map((restaurant, index) => (
                                                    <span key={index} className="saima-restaurant-tag">{restaurant}</span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                    <button
                                        className="saima-btn saima-btn-outline"
                                        onClick={() => navigate(`/dining/${category.id}`)}
                                    >
                                        View All Restaurants
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Food Court Section */}
            <section className="saima-foodcourt-section">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-6">
                            <div className="saima-foodcourt-content">
                                <h2>{foodCourtInfo.title}</h2>
                                <p>{foodCourtInfo.description}</p>
                                <div className="saima-foodcourt-features">
                                    {foodCourtInfo.features.map((feature, index) => (
                                        <div key={index} className="saima-foodcourt-feature">
                                            <span>✅</span>
                                            <span>{feature}</span>
                                        </div>
                                    ))}
                                </div>
                                <div className="saima-foodcourt-timing">
                                    <strong>Opening Hours:</strong> {foodCourtInfo.timing}
                                </div>
                                <div className="saima-foodcourt-actions">
                                    <button
                                        className="saima-btn saima-btn-primary"
                                        onClick={() => navigate('/foodcourt')}
                                    >
                                        Explore Food Court
                                    </button>
                                    <button
                                        className="saima-btn saima-btn-secondary"
                                        onClick={() => navigate('/map')}
                                    >
                                        View Location
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="saima-foodcourt-visual">
                                <img 
                                    src={foodCourtInfo.image} 
                                    alt="Food Court" 
                                    className="saima-foodcourt-image"
                                />
                                <div className="saima-foodcourt-badge">
                                    <span>🏆 Most Popular</span>
                                    <p>Family Favorite Destination</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Dining Benefits */}
            <section className="saima-benefits-section">
                <div className="container">
                    <div className="saima-section-header">
                        <h2>Why Dine at Saima Mall?</h2>
                        <p>Experience premium dining with exclusive benefits</p>
                    </div>
                    <div className="saima-benefits-grid">
                        {diningBenefits.map((benefit, index) => (
                            <div key={index} className="saima-benefit-card">
                                <div className="saima-benefit-icon">{benefit.icon}</div>
                                <h3>{benefit.title}</h3>
                                <p>{benefit.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Restaurants */}
            <section className="saima-featured-restaurants-section">
                <div className="container">
                    <div className="saima-section-header">
                        <h2>Featured Restaurants</h2>
                        <p>Don't miss these exceptional dining experiences</p>
                    </div>
                    <div className="saima-featured-restaurants-grid">
                        {featuredRestaurants.map((restaurant, index) => (
                            <div key={index} className="saima-featured-restaurant-card">
                                <div className="saima-featured-restaurant-image">
                                    <img src={restaurant.image} alt={restaurant.name} />
                                    <div className="saima-featured-restaurant-rating">
                                        <span>⭐ {restaurant.rating}</span>
                                    </div>
                                </div>
                                <div className="saima-featured-restaurant-content">
                                    <div className="saima-restaurant-cuisine">{restaurant.cuisine}</div>
                                    <h3>{restaurant.name}</h3>
                                    <p>{restaurant.description}</p>
                                    <div className="saima-restaurant-details">
                                        <div className="saima-restaurant-timing">
                                            <span>🕒 {restaurant.timing}</span>
                                        </div>
                                        <div className="saima-restaurant-special">
                                            <span>🎯 {restaurant.special}</span>
                                        </div>
                                    </div>
                                    <div className="saima-featured-restaurant-actions">
                                        <button
                                            className="saima-btn saima-btn-primary"
                                            onClick={() => navigate(`/restaurants/${restaurant.name.toLowerCase().replace(/\s+/g, '-')}`)}
                                        >
                                            View Menu
                                        </button>
                                        <button
                                            className="saima-btn saima-btn-outline"
                                            onClick={() => navigate('/reservations')}
                                        >
                                            Make Reservation
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Special Offers */}
            <section className="saima-offers-section">
                <div className="container">
                    <div className="saima-offers-content">
                        <h2>Special Dining Offers</h2>
                        <p>Exclusive deals and promotions for our valued guests</p>
                        <div className="saima-offers-grid">
                            <div className="saima-offer-card">
                                <div className="saima-offer-icon">🎉</div>
                                <h3>Weekend Brunch</h3>
                                <p>Enjoy 20% off on weekend brunch at participating restaurants</p>
                                <span className="saima-offer-valid">Valid Sat-Sun</span>
                            </div>
                            <div className="saima-offer-card">
                                <div className="saima-offer-icon">👨‍👩‍👧‍👦</div>
                                <h3>Family Package</h3>
                                <p>Special family meals with complimentary desserts for kids</p>
                                <span className="saima-offer-valid">Family Restaurants</span>
                            </div>
                            <div className="saima-offer-card">
                                <div className="saima-offer-icon">🎂</div>
                                <h3>Birthday Special</h3>
                                <p>Free dessert and special decorations for birthday celebrations</p>
                                <span className="saima-offer-valid">With Reservation</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="saima-dining-cta">
                <div className="container">
                    <div className="saima-dining-cta-content">
                        <h2>Ready to Dine?</h2>
                        <p>Experience world-class cuisine and exceptional service at Saima Mall's premier restaurants</p>
                        <div className="saima-dining-cta-actions">
                            <button
                                className="saima-btn saima-btn-primary"
                                onClick={() => navigate('/reservations')}
                            >
                                Make Reservation
                            </button>
                            <button
                                className="saima-btn saima-btn-secondary"
                                onClick={() => navigate('/restaurants')}
                            >
                                View All Restaurants
                            </button>
                        </div>
                    </div>
                </div>
            </section>

          
        </div>
    );
}