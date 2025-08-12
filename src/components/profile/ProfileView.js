import React from 'react';
import { Link } from 'react-router-dom';

const ProfileView = () => (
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
            <li><Link to="/help/request">Help</Link></li>
          </ul>
          <div className="user-menu">
            <img src="https://via.placeholder.com/40" alt="User" className="user-avatar" />
            <span className="notification-badge">3</span>
          </div>
        </nav>
      </div>
    </header>

    <main className="profile-page">
      <div className="container">
        <div className="profile-header">
          <div className="profile-cover" style={{backgroundImage: "url('https://via.placeholder.com/1200x300')"}}></div>
          <div className="profile-info">
            <div className="profile-avatar-container">
              <img src="https://via.placeholder.com/150" alt="John Doe" className="profile-avatar" />
              <button className="btn btn-outline btn-edit">Edit Profile</button>
            </div>
            <div className="profile-details">
              <h1>John Doe</h1>
              <p className="location">📍 Maple Street, Neighborhoodville</p>
              <p className="bio">Long-time resident who loves organizing community events and helping neighbors in need.</p>
              <div className="profile-stats">
                <div className="stat">
                  <span className="number">42</span>
                  <span className="label">Helps Given</span>
                </div>
                <div className="stat">
                  <span className="number">15</span>
                  <span className="label">Events Hosted</span>
                </div>
                <div className="stat">
                  <span className="number">28</span>
                  <span className="label">Items Shared</span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="profile-content">
          <div className="profile-main">
            <div className="profile-section">
              <h2>About Me</h2>
              <div className="about-grid">
                <div className="about-item">
                  <span className="label">Member Since</span>
                  <span className="value">June 2018</span>
                </div>
                <div className="about-item">
                  <span className="label">Reputation</span>
                  <span className="value">⭐ 4.8 (24 reviews)</span>
                </div>
                <div className="about-item">
                  <span className="label">Skills</span>
                  <span className="value">Handyman, Gardening, Pet Care</span>
                </div>
                <div className="about-item">
                  <span className="label">Interests</span>
                  <span className="value">BBQ, Book Club, Gardening</span>
                </div>
              </div>
            </div>
            <div className="profile-section">
              <div className="section-header">
                <h2>Recent Activity</h2>
                <div className="tabs">
                  <button className="tab active">Posts</button>
                  <button className="tab">Helps</button>
                  <button className="tab">Events</button>
                </div>
              </div>
              <div className="activity-list">
                <div className="activity-item">
                  <div className="activity-header">
                    <span className="type">Help Offered</span>
                    <span className="date">2 days ago</span>
                  </div>
                  <p>Offered to help with grocery shopping for elderly neighbors during the snowstorm.</p>
                  <div className="activity-footer">
                    <span className="status completed">Completed</span>
                    <span className="rating">⭐ 5.0</span>
                  </div>
                </div>
                <div className="activity-item">
                  <div className="activity-header">
                    <span className="type">Event Created</span>
                    <span className="date">1 week ago</span>
                  </div>
                  <p>Organized the annual Maple Street Block Party with 35 neighbors attending.</p>
                  <div className="activity-footer">
                    <span className="status upcoming">Upcoming</span>
                  </div>
                </div>
                <div className="activity-item">
                  <div className="activity-header">
                    <span className="type">Marketplace Post</span>
                    <span className="date">2 weeks ago</span>
                  </div>
                  <p>Gave away old gardening tools to a new neighbor who just moved in.</p>
                  <div className="activity-footer">
                    <span className="status completed">Completed</span>
                    <span className="rating">⭐ 4.5</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="profile-sidebar">
            <div className="sidebar-card">
              <h3>Contact</h3>
              <div className="contact-info">
                <p><strong>Email:</strong> johndoe@example.com</p>
                <p><strong>Phone:</strong> (555) 123-4567</p>
                <p><strong>Preferred Contact:</strong> Message first</p>
              </div>
              <button className="btn btn-primary w-100 mt-2">Send Message</button>
            </div>
            <div className="sidebar-card">
              <h3>Verification</h3>
              <div className="verification-badge">
                <span>✅</span>
                <p>Address Verified</p>
              </div>
              <div className="verification-badge">
                <span>✅</span>
                <p>Phone Verified</p>
              </div>
              <div className="verification-badge">
                <span>✅</span>
                <p>Email Verified</p>
              </div>
            </div>
            <div className="sidebar-card">
              <h3>Neighbor Reviews</h3>
              <div className="review">
                <div className="review-header">
                  <img src="https://via.placeholder.com/40" alt="Sarah J." className="review-avatar" />
                  <div>
                    <h4>Sarah J.</h4>
                    <span className="stars">★★★★★</span>
                  </div>
                </div>
                <p className="review-text">"John was incredibly helpful when I needed someone to walk my dog after my surgery. Very reliable!"</p>
                <span className="review-date">2 months ago</span>
              </div>
              <div className="review">
                <div className="review-header">
                  <img src="https://via.placeholder.com/40" alt="Michael T." className="review-avatar" />
                  <div>
                    <h4>Michael T.</h4>
                    <span className="stars">★★★★☆</span>
                  </div>
                </div>
                <p className="review-text">"Great organizer for our block parties. Always brings the best BBQ!"</p>
                <span className="review-date">4 months ago</span>
              </div>
              <a href="#" className="btn btn-outline w-100 mt-2">See All Reviews</a>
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

export default ProfileView;
