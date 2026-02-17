import { Link } from 'react-router-dom'
import './Home.css'

function Home() {
    return(
        <div className="home-page">
            {/* Hero Section */}
            <section className="hero">
                <div className="hero-content">
                    <h1 className="hero-title">Welcome to QuickDeal</h1>
                    <p className="hero-subtitle">Premium quality, lightning-fast delivery, and unmatched security</p>
                    <div className="hero-buttons">
                        <Link to="/about" className="btn btn-primary btn-lg me-3">Learn More</Link>
                        <Link to="/register" className="btn btn-outline-light btn-lg">Get Started</Link>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features py-5">
                <div className="container">
                    <h2 className="text-center mb-5">Why Choose Us?</h2>
                    <div className="row">
                        <div className="col-md-4 mb-4">
                            <div className="feature-card">
                                <i className="bi bi-star feature-icon">⭐</i>
                                <h4>Quality</h4>
                                <p>Premium quality products and services for all our customers.</p>
                            </div>
                        </div>
                        <div className="col-md-4 mb-4">
                            <div className="feature-card">
                                <i className="bi bi-lightning feature-icon">⚡</i>
                                <h4>Fast Delivery</h4>
                                <p>Quick and reliable service to meet your needs promptly.</p>
                            </div>
                        </div>
                        <div className="col-md-4 mb-4">
                            <div className="feature-card">
                                <i className="bi bi-shield-check feature-icon">🛡️</i>
                                <h4>Secure</h4>
                                <p>Your data and transactions are protected with us.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section className="cta py-5 bg-light">
                <div className="container text-center">
                    <h2 className="mb-4">Ready to get started?</h2>
                    <p className="lead mb-4">Join thousands of satisfied customers today!</p>
                    <Link to="/register" className="btn btn-primary btn-lg">Create Account</Link>
                </div>
            </section>
        </div>
    )
}

export default Home