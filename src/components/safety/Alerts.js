import React from 'react';
import { Link } from 'react-router-dom';

const Alerts = () => (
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

    <main className="safety-page">
      <div className="container">
        <div className="safety-header">
          <h1>Report a Safety Concern</h1>
          <p>Alert your neighbors to potential safety issues in the area</p>
        </div>
        <div className="safety-grid">
          <div className="report-form">
            <form>
              <div className="form-section">
                <h2>Incident Details</h2>
                <div className="form-group">
                  <label htmlFor="incident-type" className="form-label">Type of Incident</label>
                  <select id="incident-type" className="form-control">
                    <option>Select incident type</option>
                    <option>Theft</option>
                    <option>Suspicious Activity</option>
                    <option>Fire</option>
                    <option>Vandalism</option>
                    <option>Lost Pet</option>
                    <option>Found Pet</option>
                    <option>Traffic Hazard</option>
                    <option>Other</option>
                  </select>
                </div>
                <div className="form-group">
                  <label htmlFor="incident-description" className="form-label">Description</label>
                  <textarea id="incident-description" className="form-control" rows="5" placeholder="Describe what happened, when it occurred, and any identifying details"></textarea>
                </div>
                <div className="form-group">
                  <label htmlFor="incident-location" className="form-label">Location</label>
                  <input type="text" id="incident-location" className="form-control" placeholder="Address or nearest cross streets" />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="incident-date" className="form-label">Date</label>
                    <input type="date" id="incident-date" className="form-control" />
                  </div>
                  <div className="form-group">
                    <label htmlFor="incident-time" className="form-label">Time</label>
                    <input type="time" id="incident-time" className="form-control" />
                  </div>
                </div>
              </div>
              <div className="form-section">
                <h2>Photos (Optional)</h2>
                <div className="photo-upload">
                  <div className="upload-preview">
                    <div className="photo-placeholder">
                      <span>📷</span>
                      <p>Add photo evidence if available</p>
                    </div>
                  </div>
                  <div className="upload-options">
                    <button type="button" className="btn btn-outline">
                      <span>📷</span>
                      Take Photo
                    </button>
                    <button type="button" className="btn btn-outline">
                      <span>🖼️</span>
                      Upload Photo
                    </button>
                  </div>
                </div>
              </div>
              <div className="form-section">
                <h2>Privacy Options</h2>
                <div className="form-check">
                  <input type="checkbox" id="anonymous-report" className="form-check-input" />
                  <label htmlFor="anonymous-report" className="form-check-label">Post anonymously (your identity will not be shared)</label>
                </div>
                <div className="form-check">
                  <input type="checkbox" id="police-reported" className="form-check-input" />
                  <label htmlFor="police-reported" className="form-check-label">This incident has been reported to authorities</label>
                </div>
                <div className="form-group mt-2">
                  <label htmlFor="police-details" className="form-label">Police Report Details</label>
                  <input type="text" id="police-details" className="form-control" placeholder="Case number, officer name, etc." />
                </div>
              </div>
              <div className="alert-options">
                <h3>Alert Radius</h3>
                <p>Select how far to distribute this alert:</p>
                <div className="radius-options">
                  <label className="radius-option">
                    <input type="radio" name="alert-radius" defaultChecked />
                    <span>Immediate Neighbors (1 block)</span>
                  </label>
                  <label className="radius-option">
                    <input type="radio" name="alert-radius" />
                    <span>Nearby (5 blocks)</span>
                  </label>
                  <label className="radius-option">
                    <input type="radio" name="alert-radius" />
                    <span>Wider Area (1 mile)</span>
                  </label>
                </div>
              </div>
              <div className="form-actions">
                <button type="button" className="btn btn-outline">Cancel</button>
                <button type="submit" className="btn btn-primary">Submit Report</button>
              </div>
            </form>
          </div>
          <div className="safety-sidebar">
            <div className="sidebar-card">
              <h3>Safety Guidelines</h3>
              <ul className="guidelines-list">
                <li>Only report factual information</li>
                <li>Do not post personal information</li>
                <li>For emergencies, call 911 first</li>
                <li>Be specific about locations and times</li>
                <li>Follow up if situation changes</li>
              </ul>
            </div>
            <div className="sidebar-card">
              <h3>Recent Safety Alerts</h3>
              <div className="alerts-list">
                <div className="alert-item">
                  <div className="alert-header">
                    <h4>Suspicious Activity</h4>
                    <span className="alert-time">2 hours ago</span>
                  </div>
                  <p>Person checking car doors on Maple St around 3am</p>
                </div>
                <div className="alert-item">
                  <div className="alert-header">
                    <h4>Lost Pet</h4>
                    <span className="alert-time">1 day ago</span>
                  </div>
                  <p>Small black cat with white paws missing near Oak Ave</p>
                </div>
              </div>
              <Link to="/safety/alerts" className="btn btn-outline w-100 mt-2">View All Alerts</Link>
            </div>
            <div className="sidebar-card emergency-contacts">
              <h3>Emergency Contacts</h3>
              <div className="contact-item">
                <span>🚨</span>
                <div>
                  <h4>Police Non-Emergency</h4>
                  <p>(555) 123-4567</p>
                </div>
              </div>
              <div className="contact-item">
                <span>🔥</span>
                <div>
                  <h4>Fire Department</h4>
                  <p>(555) 987-6543</p>
                </div>
              </div>
              <div className="contact-item">
                <span>🏥</span>
                <div>
                  <h4>Nearest Hospital</h4>
                  <p>City General - (555) 456-7890</p>
                </div>
              </div>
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

export default Alerts;
