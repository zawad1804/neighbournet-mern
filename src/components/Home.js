import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => (
  <>
    <header>
      <div className="container">
        <nav>
          <Link to="/" className="logo">The <span>NeighbourNet</span></Link>
          <ul className="nav-links">
            <li><a href="#features">Features</a></li>
            <li><a href="#how-it-works">How It Works</a></li>
            <li><Link to="/login">Login</Link></li>
            <li><Link to="/register" className="btn btn-primary">Sign Up</Link></li>
          </ul>
        </nav>
      </div>
    </header>
    <main>
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <h1>Connect with Your Neighborhood</h1>
            <p className="mt-2">The NeighbourNet helps you build stronger communities by connecting neighbors for help, events, safety, and more.</p>
            <div className="mt-3">
              <Link to="/register" className="btn btn-primary">Join Now</Link>
              <a href="#how-it-works" className="btn btn-outline ml-2">Learn More</a>
            </div>
          </div>
          <div className="hero-image">
            <img src="https://via.placeholder.com/600x400" alt="Neighbors connecting" />
          </div>
        </div>
      </section>
      <section id="features" className="features">
        <div className="container">
          <h2 className="text-center">Features</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">👥</div>
              <h3>Community Feed</h3>
              <p>Stay updated with what's happening in your neighborhood through categorized posts.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🤝</div>
              <h3>Help Network</h3>
              <p>Request or offer help for things like elderly support, pet sitting, or groceries.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎉</div>
              <h3>Local Events</h3>
              <p>Create or join neighborhood events like BBQs, parties, or community gatherings.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🛒</div>
              <h3>Marketplace</h3>
              <p>Sell, lend, give away, or barter items with your trusted neighbors.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🚨</div>
              <h3>Safety Alerts</h3>
              <p>Report and receive alerts about safety issues in your area, optionally anonymous.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🏆</div>
              <h3>Leaderboard</h3>
              <p>Recognize top helpers in your community with our volunteer leaderboard.</p>
            </div>
          </div>
        </div>
      </section>
      <section id="how-it-works" className="how-it-works">
        <div className="container">
          <h2 className="text-center">How It Works</h2>
          <div className="steps">
            <div className="step">
              <div className="step-number">1</div>
              <h3>Create Your Profile</h3>
              <p>Sign up and verify your address to connect with your real neighbors.</p>
            </div>
            <div className="step">
              <div className="step-number">2</div>
              <h3>Explore Your Neighborhood</h3>
              <p>See what's happening in your community through the feed and events.</p>
            </div>
            <div className="step">
              <div className="step-number">3</div>
              <h3>Engage & Connect</h3>
              <p>Offer help, join events, or start conversations with your neighbors.</p>
            </div>
          </div>
        </div>
      </section>
      <section className="testimonials">
        <div className="container">
          <h2 className="text-center">What Our Users Say</h2>
          <div className="testimonial-grid">
            <div className="testimonial-card">
              <p>"The NeighbourNet helped me find someone to walk my dog when I was sick. Such a lifesaver!"</p>
              <div className="testimonial-author">
                <img src="https://via.placeholder.com/50" alt="Sarah J." className="author-avatar" />
                <div>
                  <h4>Sarah J.</h4>
                  <p>Maple Street</p>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <p>"Our block party was a huge success thanks to the event planning tools!"</p>
              <div className="testimonial-author">
                <img src="https://via.placeholder.com/50" alt="Michael T." className="author-avatar" />
                <div>
                  <h4>Michael T.</h4>
                  <p>Oak Avenue</p>
                </div>
              </div>
            </div>
            <div className="testimonial-card">
              <p>"I've made great friends and even found a babysitter through this platform."</p>
              <div className="testimonial-author">
                <img src="https://via.placeholder.com/50" alt="Priya K." className="author-avatar" />
                <div>
                  <h4>Priya K.</h4>
                  <p>Pine Road</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
    <footer>
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>The NeighbourNet</h3>
            <p>Building stronger communities one neighborhood at a time.</p>
          </div>
          <div className="footer-section">
            <h3>Quick Links</h3>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><a href="#features">Features</a></li>
              <li><a href="#how-it-works">How It Works</a></li>
              <li><Link to="/login">Login</Link></li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>Legal</h3>
            <ul>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Service</a></li>
              <li><a href="#">Community Guidelines</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>Contact</h3>
            <ul>
              <li><a href="mailto:hello@neighbournet.com">hello@neighbournet.com</a></li>
              <li><a href="#">Help Center</a></li>
              <li><a href="#">Feedback</a></li>
            </ul>
          </div>
        </div>
        <div className="copyright">
          <p>&copy; 2023 The NeighbourNet. All rights reserved.</p>
        </div>
      </div>
    </footer>
  </>
);

export default Home;
