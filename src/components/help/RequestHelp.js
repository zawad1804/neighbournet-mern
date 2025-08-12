import React from 'react';
import { Link } from 'react-router-dom';

const RequestHelp = () => (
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
            <li><Link to="/help/request" className="active">Help</Link></li>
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
          <h1>Request Help from Neighbors</h1>
          <p>Get assistance with tasks from trusted people in your community</p>
        </div>
        <div className="help-grid">
          <div className="help-form">
            <form>
              <div className="form-section">
                <h2>What do you need help with?</h2>
                <div className="form-group">
                  <label htmlFor="help-title" className="form-label">Title</label>
                  <input type="text" id="help-title" className="form-control" placeholder="Brief description of what you need" />
                </div>
                <div className="form-group">
                  <label htmlFor="help-category" className="form-label">Category</label>
                  <select id="help-category" className="form-control">
                    <option>Select a category</option>
                    <option>Elderly Support</option>
                    <option>Pet Sitting</option>
                    <option>Groceries</option>
                    <option>Home Repairs</option>
                    <option>Childcare</option>
                    <option>Moving Help</option>
                    <option>Yard Work</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="help-description" className="form-label">Details</label>
                  <textarea id="help-description" className="form-control" rows="5" placeholder="Describe what you need help with, any specific requirements, etc."></textarea>
                </div>
              </div>
              <div className="form-section">
                <h2>When do you need help?</h2>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="help-date" className="form-label">Date</label>
                    <input type="date" id="help-date" className="form-control" />
                  </div>
                  <div className="form-group">
                    <label htmlFor="help-time" className="form-label">Time</label>
                    <input type="time" id="help-time" className="form-control" />
                  </div>
                  <div className="form-group">
                    <label htmlFor="help-duration" className="form-label">Duration</label>
                    <select id="help-duration" className="form-control">
                      <option>Less than 1 hour</option>
                      <option>1-2 hours</option>
                      <option>2-4 hours</option>
                      <option>4+ hours</option>
                      <option>Flexible</option>
                    </select>
                  </div>
                </div>
                <div className="form-check">
                  <input type="checkbox" id="urgent-help" className="form-check-input" />
                  <label htmlFor="urgent-help" className="form-check-label">This is an urgent request</label>
                </div>
              </div>
              <div className="form-section">
                <h2>Compensation (optional)</h2>
                <div className="compensation-options">
                  <button type="button" className="compensation-option active"><span>❤️</span><span>Volunteer</span></button>
                  <button type="button" className="compensation-option"><span>💰</span><span>Pay</span></button>
                  <button type="button" className="compensation-option"><span>🔄</span><span>Trade/Barter</span></button>
                </div>
                <div className="form-group mt-2">
                  <label htmlFor="compensation-details" className="form-label">Compensation Details</label>
                  <input type="text" id="compensation-details" className="form-control" placeholder="Amount, what you can offer in trade, etc." />
                </div>
              </div>
              <div className="form-actions">
                <button type="button" className="btn btn-outline">Cancel</button>
                <button type="submit" className="btn btn-primary">Post Request</button>
              </div>
            </form>
          </div>
          <div className="help-sidebar">
            <div className="sidebar-card">
              <h3>How It Works</h3>
              <div className="how-it-works">
                <div className="step">
                  <span className="step-number">1</span>
                  <p>Describe what you need help with</p>
                </div>
                <div className="step">
                  <span className="step-number">2</span>
                  <p>Neighbors will respond with offers to help</p>
                </div>
                <div className="step">
                  <span className="step-number">3</span>
                  <p>Choose the helper that fits best</p>
                </div>
                <div className="step">
                  <span className="step-number">4</span>
                  <p>After completion, leave feedback</p>
                </div>
              </div>
            </div>
            <div className="sidebar-card">
              <h3>Tips for Getting Help</h3>
              <ul className="tips-list">
                <li>Be clear about what you need</li>
                <li>Include specific dates/times if possible</li>
                <li>Mention any special requirements</li>
                <li>Respond promptly to offers</li>
                <li>Show appreciation for helpers</li>
              </ul>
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

export default RequestHelp;
