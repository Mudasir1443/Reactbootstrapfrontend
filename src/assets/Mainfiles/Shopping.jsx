import React from "react";
import { useNavigate } from "react-router-dom";
import './Shopping.css';

export default function ShoppingServices() {
    const navigate = useNavigate();

    const shoppingCategories = [
        {
            id: 1,
            title: "Luxury Fashion",
            description: "Premium designer brands and haute couture",
            stores: 45,
            image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop&auto=format",
            featuredBrands: ["Gucci", "Louis Vuitton", "Chanel", "Prada"],
            floor: "Ground Floor"
        },
        {
            id: 2,
            title: "Electronics & Tech",
            description: "Latest gadgets, smartphones, and home appliances",
            stores: 35,
            image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=600&h=400&fit=crop&auto=format",
            featuredBrands: ["Apple", "Samsung", "Sony", "LG"],
            floor: "First Floor"
        },
        {
            id: 3,
            title: "Beauty & Cosmetics",
            description: "Premium skincare, makeup, and fragrance brands",
            stores: 28,
            image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&h=400&fit=crop&auto=format",
            featuredBrands: ["Sephora", "MAC", "Estée Lauder", "L'Occitane"],
            floor: "Second Floor"
        },
        {
            id: 4,
            title: "Home & Living",
            description: "Furniture, home decor, and lifestyle products",
            stores: 32,
            image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600&h=400&fit=crop&auto=format",
            featuredBrands: ["IKEA", "Pottery Barn", "Crate & Barrel", "West Elm"],
            floor: "Third Floor"
        },
        {
            id: 5,
            title: "Sports & Outdoor",
            description: "Sportswear, equipment, and outdoor gear",
            stores: 22,
            image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&h=400&fit=crop&auto=format",
            featuredBrands: ["Nike", "Adidas", "Under Armour", "The North Face"],
            floor: "Fourth Floor"
        },
        {
            id: 6,
            title: "Kids & Toys",
            description: "Children's fashion, toys, and educational products",
            stores: 18,
            image: "https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?w=600&h=400&fit=crop&auto=format",
            featuredBrands: ["Toys 'R' Us", "Lego", "Carter's", "Build-A-Bear"],
            floor: "Fifth Floor"
        }
    ];

    const featuredStores = [
        {
            name: "Luxury Gallery",
            category: "Fashion",
            description: "Curated collection of international luxury brands",
            image: "https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?w=400&h=300&fit=crop&auto=format",
            discount: "20% OFF",
            timing: "10AM - 10PM"
        },
        {
            name: "Tech World",
            category: "Electronics",
            description: "Latest technology and electronics from top brands",
            image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop&auto=format",
            discount: "15% OFF",
            timing: "10AM - 10PM"
        },
        {
            name: "Beauty Haven",
            category: "Cosmetics",
            description: "Premium beauty products and expert consultations",
            image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=300&fit=crop&auto=format",
            discount: "Buy 2 Get 1 Free",
            timing: "10AM - 10PM"
        },
        {
            name: "Home Essentials",
            category: "Home & Living",
            description: "Everything for your dream home and living space",
            image: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&h=300&fit=crop&auto=format",
            discount: "30% OFF",
            timing: "10AM - 10PM"
        }
    ];

    const shoppingBenefits = [
        {
            icon: "🛒",
            title: "200+ Stores",
            description: "Wide variety of international and local brands"
        },
        {
            icon: "💰",
            title: "Best Prices",
            description: "Competitive pricing with regular discounts and offers"
        },
        {
            icon: "⭐",
            title: "Premium Brands",
            description: "Exclusive collections from world-renowned brands"
        },
        {
            icon: "🚗",
            title: "Free Parking",
            description: "2000+ parking spaces with valet service"
        },
        {
            icon: "🎁",
            title: "Loyalty Program",
            description: "Earn points and get exclusive member benefits"
        },
        {
            icon: "📱",
            title: "Digital Shopping",
            description: "Mobile app for easy browsing and purchases"
        }
    ];

    return (
        <div className="saima-shopping-page">
            {/* Hero Section */}
            <section className="saima-shopping-hero">
                <div className="container">
                    <div className="saima-shopping-hero-content">
                        <h1 className="saima-shopping-title">Shopping at Saima Mall</h1>
                        <p className="saima-shopping-subtitle">
                            Discover 200+ premium stores featuring international brands, luxury boutiques, 
                            and exclusive collections for the ultimate shopping experience.
                        </p>
                        <div className="saima-shopping-stats">
                            <div className="saima-shopping-stat">
                                <h3>200+</h3>
                                <p>Premium Stores</p>
                            </div>
                            <div className="saima-shopping-stat">
                                <h3>50+</h3>
                                <p>International Brands</p>
                            </div>
                            <div className="saima-shopping-stat">
                                <h3>6</h3>
                                <p>Shopping Floors</p>
                            </div>
                            <div className="saima-shopping-stat">
                                <h3>1000+</h3>
                                <p>Brands Available</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="saima-shopping-hero-image">
                    <img 
                        src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200&h=500&fit=crop&auto=format" 
                        alt="Saima Mall Shopping" 
                    />
                </div>
            </section>

            {/* Shopping Categories */}
            <section className="saima-categories-section">
                <div className="container">
                    <div className="saima-section-header">
                        <h2>Shop by Category</h2>
                        <p>Explore our diverse range of shopping categories</p>
                    </div>
                    <div className="saima-categories-grid">
                        {shoppingCategories.map((category) => (
                            <div key={category.id} className="saima-category-card">
                                <div className="saima-category-image">
                                    <img src={category.image} alt={category.title} />
                                    <div className="saima-category-overlay">
                                        <div className="saima-category-content">
                                            <button
                                                className="saima-btn saima-btn-explore"
                                                onClick={() => navigate(`/shopping/${category.id}`)}
                                            >
                                                Explore Stores
                                            </button>
                                        </div>
                                    </div>
                                    <div className="saima-category-badge">
                                        <span>{category.stores} Stores</span>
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
                                        <div className="saima-category-brands">
                                            <strong>Featured Brands:</strong>
                                            <div className="saima-brands-list">
                                                {category.featuredBrands.map((brand, index) => (
                                                    <span key={index} className="saima-brand-tag">{brand}</span>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                    <button
                                        className="saima-btn saima-btn-outline"
                                        onClick={() => navigate(`/shopping/${category.id}`)}
                                    >
                                        View All Stores
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Shopping Benefits */}
            <section className="saima-benefits-section">
                <div className="container">
                    <div className="saima-section-header">
                        <h2>Why Shop at Saima Mall?</h2>
                        <p>Experience premium shopping with exclusive benefits</p>
                    </div>
                    <div className="saima-benefits-grid">
                        {shoppingBenefits.map((benefit, index) => (
                            <div key={index} className="saima-benefit-card">
                                <div className="saima-benefit-icon">{benefit.icon}</div>
                                <h3>{benefit.title}</h3>
                                <p>{benefit.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Featured Stores */}
            <section className="saima-featured-stores-section">
                <div className="container">
                    <div className="saima-section-header">
                        <h2>Featured Stores</h2>
                        <p>Don't miss these exclusive offers and promotions</p>
                    </div>
                    <div className="saima-featured-stores-grid">
                        {featuredStores.map((store, index) => (
                            <div key={index} className="saima-featured-store-card">
                                <div className="saima-featured-store-image">
                                    <img src={store.image} alt={store.name} />
                                    <div className="saima-featured-store-badge">
                                        <span>{store.discount}</span>
                                    </div>
                                </div>
                                <div className="saima-featured-store-content">
                                    <div className="saima-store-category">{store.category}</div>
                                    <h3>{store.name}</h3>
                                    <p>{store.description}</p>
                                    <div className="saima-store-timing">
                                        <span>🕒 {store.timing}</span>
                                    </div>
                                    <div className="saima-featured-store-actions">
                                        <button
                                            className="saima-btn saima-btn-primary"
                                            onClick={() => navigate(`/stores/${store.name.toLowerCase().replace(/\s+/g, '-')}`)}
                                        >
                                            Visit Store
                                        </button>
                                        <button
                                            className="saima-btn saima-btn-outline"
                                            onClick={() => navigate('/offers')}
                                        >
                                            View Offer
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Shopping Guide */}
            <section className="saima-shopping-guide-section">
                <div className="container">
                    <div className="row align-items-center">
                        <div className="col-lg-6">
                            <div className="saima-shopping-guide-content">
                                <h2>Shopping Made Easy</h2>
                                <p>
                                    Navigate through our 6 floors of premium shopping with ease. 
                                    Our digital directories, helpful staff, and mobile app make 
                                    your shopping experience seamless and enjoyable.
                                </p>
                                <div className="saima-guide-features">
                                    <div className="saima-guide-feature">
                                        <span>🗺️</span>
                                        <div>
                                            <strong>Digital Directories</strong>
                                            <p>Interactive maps and store locators</p>
                                        </div>
                                    </div>
                                    <div className="saima-guide-feature">
                                        <span>📱</span>
                                        <div>
                                            <strong>Mobile App</strong>
                                            <p>Browse stores and get exclusive offers</p>
                                        </div>
                                    </div>
                                    <div className="saima-guide-feature">
                                        <span>👥</span>
                                        <div>
                                            <strong>Personal Shopping</strong>
                                            <p>Expert assistance for your shopping needs</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="saima-shopping-guide-actions">
                                    <button
                                        className="saima-btn saima-btn-primary"
                                        onClick={() => navigate('/map')}
                                    >
                                        View Mall Map
                                    </button>
                                    <button
                                        className="saima-btn saima-btn-secondary"
                                        onClick={() => navigate('/app')}
                                    >
                                        Download App
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div className="col-lg-6">
                            <div className="saima-shopping-guide-visual">
                                <img 
                                    src="https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?w=600&h=400&fit=crop&auto=format" 
                                    alt="Shopping Guide" 
                                    className="saima-guide-image"
                                />
                                <div className="saima-guide-badge">
                                    <span>🏆 Award Winning</span>
                                    <p>Best Shopping Mall 2024</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="saima-shopping-cta">
                <div className="container">
                    <div className="saima-shopping-cta-content">
                        <h2>Ready to Shop?</h2>
                        <p>Visit Saima Mall today and experience premium shopping like never before</p>
                        <div className="saima-shopping-cta-actions">
                            <button
                                className="saima-btn saima-btn-primary"
                                onClick={() => navigate('/visit')}
                            >
                                Plan Your Visit
                            </button>
                            <button
                                className="saima-btn saima-btn-secondary"
                                onClick={() => navigate('/stores')}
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