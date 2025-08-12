
import React from 'react';
import { Link } from 'react-router-dom';

const OfferHelp = () => (
  <>
    <header>
      <div className="container">
        <nav>
              <Link to="/" className="logo">The <span>NeighbourNet</span></Link>
          <ul className="nav-links">
                <li><Link to="/admin/dashboard">Dashboard</Link></li>
                <li><Link to="/community/feed">Community</Link></li>
                <li><Link to="/events/list">Events</Link></li>
                <li><Link to="/marketplace/list">Marketplace</Link></li>
                <li><Link to="/help/offer">Help</Link></li>
          </ul>
          <div className="user-menu">
            <img src="https://via.placeholder.com/40" alt="User" className="user-avatar" />
            <span className="notification-badge">3</span>
          </div>
        </nav>
      </div>
    </header>

    <main className="help-page">
      <div className="container">
        <div className="help-header">
          <h1>Offer Help to Neighbors</h1>
          <p>Share your skills and time to support your community</p>
        </div>
        <div className="help-grid">
          <div className="help-form">
            <form>
              <div className="form-section">
                <h2>What can you help with?</h2>
                <div className="form-group">
                  <label htmlFor="offer-title" className="form-label">Title</label>
                  <input type="text" id="offer-title" className="form-control" placeholder="Brief description of what you can offer" />
                </div>
                <div className="form-group">
                  <label htmlFor="offer-category" className="form-label">Category</label>
                  <select id="offer-category" className="form-control">
                    <option>Select a category</option>
                    <option>Elderly Support</option>
                    <option>Pet Sitting</option>
                    <option>Groceries</option>
                    <option>Home Repairs</option>
                    <option>Childcare</option>
                    <option>Moving Help</option>
                    <option>Yard Work</option>
                    <option>Tutoring</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="offer-description" className="form-label">Details</label>
                  <textarea id="offer-description" className="form-control" rows="5" placeholder="Describe what you can help with, your experience, availability, etc."></textarea>
                </div>
              </div>
              <div className="form-section">
                <h2>When are you available?</h2>
                <div className="form-group">
                  <label className="form-label">Availability</label>
                  <div className="availability-grid">
                    <label className="checkbox"><input type="checkbox" /> Monday</label>
                    <label className="checkbox"><input type="checkbox" /> Tuesday</label>
                    <label className="checkbox"><input type="checkbox" /> Wednesday</label>
                    <label className="checkbox"><input type="checkbox" /> Thursday</label>
                    <label className="checkbox"><input type="checkbox" /> Friday</label>
                    <label className="checkbox"><input type="checkbox" /> Saturday</label>
                    <label className="checkbox"><input type="checkbox" /> Sunday</label>
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="offer-time" className="form-label">Preferred Time</label>
                  <select id="offer-time" className="form-control">
                    <option>Any time</option>
                    <option>Morning (8am-12pm)</option>
                    <option>Afternoon (12pm-5pm)</option>
                    <option>Evening (5pm-9pm)</option>
                    <option>Weekends only</option>
                  </select>
                </div>
              </div>
              <div className="form-section">
                <h2>Compensation (optional)</h2>
                <div className="compensation-options">
                  <button type="button" className="compensation-option active"><span>❤️</span><span>Volunteer</span></button>
                  <button type="button" className="compensation-option"><span>💰</span><span>Paid</span></button>
                  <button type="button" className="compensation-option"><span>🔄</span><span>Trade/Barter</span></button>
                </div>
                <div className="form-group mt-2">
                  <label htmlFor="offer-compensation" className="form-label">Compensation Details</label>
                  <input type="text" id="offer-compensation" className="form-control" placeholder="Your rate, what you'd like in trade, etc." />
                </div>
              </div>
              <div className="form-actions">
                <button type="button" className="btn btn-outline">Cancel</button>
                <button type="submit" className="btn btn-primary">Post Offer</button>
              </div>
            </form>
          </div>
          <div className="help-sidebar">
            <div className="sidebar-card">
              <h3>Why Offer Help?</h3>
              <ul className="benefits-list">
                <li>Build stronger community connections</li>
                <li>Earn reputation points on your profile</li>
                <li>Appear on the volunteer leaderboard</li>
                <li>Get reciprocal help when you need it</li>
                <li>Feel good about helping others</li>
              </ul>
            </div>
            <div className="sidebar-card">
              <h3>Top Help Categories</h3>
              <div className="categories-list">
                <span className="category-tag">Groceries</span>
                <span className="category-tag">Pet Sitting</span>
                <span className="category-tag">Yard Work</span>
                <span className="category-tag">Moving Help</span>
                <span className="category-tag">Home Repairs</span>
                <span className="category-tag">Tech Support</span>
              </div>
            </div>
            <div className="sidebar-card">
              <h3>Your Help Stats</h3>
              <div className="stats-grid">
                <div className="stat-item">
                  <span className="stat-number">24</span>
                  <span className="stat-label">Helps Given</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">4.8</span>
                  <span className="stat-label">Avg Rating</span>
                </div>
              </div>
              <a href="#" className="btn btn-outline w-100 mt-2">View Your Help History</a>
            </div>
          </div>
        </div>
      </div>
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
                  <li><Link to="/community/feed">Community</Link></li>
                  <li><Link to="/events/list">Events</Link></li>
                  <li><Link to="/marketplace/list">Marketplace</Link></li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>Help</h3>
            <ul>
              <li><a href="#">FAQ</a></li>
              <li><a href="#">Support</a></li>
              <li><a href="#">Community Guidelines</a></li>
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

export default OfferHelp;
