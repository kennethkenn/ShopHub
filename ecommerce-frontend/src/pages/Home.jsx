import { Link } from 'react-router-dom';
import { ArrowRight, ShoppingBag, CreditCard, Package } from 'lucide-react';
import './Home.css';

function Home() {
    return (
        <div className="home">
            <section className="hero">
                <div className="container">
                    <div className="hero-layout">
                        <div className="hero-content">
                            <span className="hero-kicker">Online store</span>
                            <h1 className="hero-title">
                                Everyday products, straightforward checkout.
                            </h1>
                            <p className="hero-subtitle">
                                Browse the catalogue, manage your cart and follow every order
                                from payment to delivery in one place.
                            </p>
                            <div className="hero-buttons">
                                <Link to="/products" className="btn btn-primary btn-large">
                                    Browse products <ArrowRight size={18} />
                                </Link>
                                <Link to="/register" className="btn btn-outline btn-large">
                                    Create account
                                </Link>
                            </div>
                            <div className="hero-highlights">
                                <span>Card &amp; M-Pesa payments</span>
                                <span>Order history</span>
                                <span>Admin dashboard</span>
                            </div>
                        </div>

                        <aside className="hero-panel">
                            <h3>What&apos;s inside</h3>
                            <div className="hero-panel-row">
                                <strong>Catalogue</strong>
                                <span>Search, filter by category and sort products by price or name.</span>
                            </div>
                            <div className="hero-panel-row">
                                <strong>Checkout</strong>
                                <span>Pay with Stripe card payments or M-Pesa mobile money.</span>
                            </div>
                            <div className="hero-panel-row">
                                <strong>Account</strong>
                                <span>Save your cart, track orders and manage your profile.</span>
                            </div>
                            <Link to="/products" className="btn btn-secondary hero-panel-btn">
                                View catalogue
                            </Link>
                        </aside>
                    </div>
                </div>
            </section>

            <section className="features">
                <div className="container">
                    <div className="grid grid-3">
                        <div className="feature-card">
                            <div className="feature-icon">
                                <ShoppingBag size={20} />
                            </div>
                            <h3>Product catalogue</h3>
                            <p>Browse by category, search by name and sort by price.</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">
                                <CreditCard size={20} />
                            </div>
                            <h3>Flexible payment</h3>
                            <p>Stripe card checkout and M-Pesa mobile money flows.</p>
                        </div>
                        <div className="feature-card">
                            <div className="feature-icon">
                                <Package size={20} />
                            </div>
                            <h3>Order tracking</h3>
                            <p>Review past orders and their status from your account.</p>
                        </div>
                    </div>
                </div>
            </section>

            <section className="cta">
                <div className="container">
                    <div className="cta-content">
                        <div>
                            <h2>Ready to start shopping?</h2>
                            <p>Create an account to save your cart and track orders.</p>
                        </div>
                        <div className="cta-actions">
                            <Link to="/register" className="btn btn-secondary btn-large">
                                Create account
                            </Link>
                            <Link to="/login" className="btn btn-outline-light btn-large">
                                Sign in
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Home;
