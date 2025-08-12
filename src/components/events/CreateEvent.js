
import React from 'react';

const CreateEvent = () => (
  <>
    <header>
      <div className="container">
        <nav>
          <a href="../index.html" className="logo">The <span>NeighbourNet</span></a>
          <ul className="nav-links">
            <li><a href="../dashboard.html">Dashboard</a></li>
            <li><a href="../community/feed.html">Community</a></li>
            <li><a href="list.html">Events</a></li>
            <li><a href="../marketplace/list.html">Marketplace</a></li>
            <li><a href="../help/request.html">Help</a></li>
          </ul>
          <div className="user-menu">
            <img src="https://via.placeholder.com/40" alt="User" className="user-avatar" />
            <span className="notification-badge">3</span>
          </div>
        </nav>
      </div>
    </header>

    <main className="create-event-page">
      <div className="container">
        <div className="page-header">
          <h1>Create New Event</h1>
          <p>Organize a gathering for your neighbors</p>
        </div>
        <form className="event-form">
          <div className="form-section">
            <h2>Basic Information</h2>
            <div className="form-group">
              <label htmlFor="event-title" className="form-label">Event Title</label>
              <input type="text" id="event-title" className="form-control" placeholder="e.g. Block Party, Yard Sale" />
            </div>
            <div className="form-group">
              <label htmlFor="event-description" className="form-label">Description</label>
              <textarea id="event-description" className="form-control" rows="4" placeholder="Tell neighbors what to expect..."></textarea>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="event-category" className="form-label">Category</label>
                <select id="event-category" className="form-control">
                  <option>Select a category</option>
                  <option>Social</option>
                  <option>Fundraiser</option>
                  <option>Yard Sale</option>
                  <option>Meeting</option>
                  <option>Sports</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="event-privacy" className="form-label">Privacy</label>
                <select id="event-privacy" className="form-control">
                  <option>Public (Visible to all neighbors)</option>
                  <option>Private (Invite only)</option>
                </select>
              </div>
            </div>
          </div>
          <div className="form-section">
            <h2>Date & Time</h2>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="event-date" className="form-label">Date</label>
                <input type="date" id="event-date" className="form-control" />
              </div>
              <div className="form-group">
                <label htmlFor="event-time" className="form-label">Start Time</label>
                <input type="time" id="event-time" className="form-control" />
              </div>
              <div className="form-group">
                <label htmlFor="event-end-time" className="form-label">End Time</label>
                <input type="time" id="event-end-time" className="form-control" />
              </div>
            </div>
            <div className="form-check">
              <input type="checkbox" id="recurring-event" className="form-check-input" />
              <label htmlFor="recurring-event" className="form-check-label">This is a recurring event</label>
            </div>
          </div>
          <div className="form-section">
            <h2>Location</h2>
            <div className="form-group">
              <label htmlFor="event-location" className="form-label">Address</label>
              <input type="text" id="event-location" className="form-control" placeholder="Enter address or select below" />
            </div>
            <div className="location-options">
              <button type="button" className="location-option active">
                <span>🏠</span>
                <span>My Home</span>
              </button>
              <button type="button" className="location-option">
                <span>🏞️</span>
                <span>Park</span>
              </button>
              <button type="button" className="location-option">
                <span>🏢</span>
                <span>Community Center</span>
              </button>
              <button type="button" className="location-option">
                <span>📍</span>
                <span>Other</span>
              </button>
            </div>
            <div className="form-group mt-2">
              <label htmlFor="event-location-details" className="form-label">Location Details</label>
              <textarea id="event-location-details" className="form-control" rows="2" placeholder="Additional details like which park, room number, etc."></textarea>
            </div>
          </div>
          <div className="form-section">
            <h2>Event Image</h2>
            <div className="image-upload">
              <div className="upload-preview">
                <img src="https://via.placeholder.com/400x200" alt="Event Preview" id="event-image-preview" />
                <button type="button" className="btn btn-outline change-image-btn">Change Image</button>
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
                <button type="button" className="btn btn-outline">
                  <span>🎨</span>
                  Select Template
                </button>
              </div>
            </div>
          </div>
          <div className="form-section">
            <h2>Additional Options</h2>
            <div className="form-check">
              <input type="checkbox" id="rsvp-required" className="form-check-input" defaultChecked />
              <label htmlFor="rsvp-required" className="form-check-label">Require RSVP</label>
            </div>
            <div className="form-check">
              <input type="checkbox" id="show-attendees" className="form-check-input" defaultChecked />
              <label htmlFor="show-attendees" className="form-check-label">Show attendee list publicly</label>
            </div>
            <div className="form-check">
              <input type="checkbox" id="allow-comments" className="form-check-input" defaultChecked />
              <label htmlFor="allow-comments" className="form-check-label">Allow comments</label>
            </div>
            <div className="form-check">
              <input type="checkbox" id="featured-event" className="form-check-input" />
              <label htmlFor="featured-event" className="form-check-label">Request featured placement (admin approval required)</label>
            </div>
          </div>
          <div className="form-actions">
            <button type="button" className="btn btn-outline">Cancel</button>
            <button type="submit" className="btn btn-primary">Create Event</button>
          </div>
        </form>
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
              <li><a href="../index.html">Home</a></li>
              <li><a href="../community/feed.html">Community</a></li>
              <li><a href="list.html">Events</a></li>
              <li><a href="../marketplace/list.html">Marketplace</a></li>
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

export default CreateEvent;
