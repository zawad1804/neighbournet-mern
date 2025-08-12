
import React from 'react';

const ListEvents = () => (
  <>
    <header>
      <div className="container">
        <nav>
          <a href="../index.html" className="logo">The <span>NeighbourNet</span></a>
          <ul className="nav-links">
            <li><a href="../dashboard.html">Dashboard</a></li>
            <li><a href="../community/feed.html">Community</a></li>
            <li><a href="list.html" className="active">Events</a></li>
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

    <main className="events-page">
      <div className="container">
        <div className="events-header">
          <h1>Neighborhood Events</h1>
          <div className="events-controls">
            <div className="view-toggle">
              <button className="view-btn active">List View</button>
              <button className="view-btn">Calendar</button>
            </div>
            <button className="btn btn-primary">Create Event</button>
          </div>
        </div>
        <div className="events-filter">
          <div className="filter-group">
            <label htmlFor="date-filter" className="filter-label">Date</label>
            <select id="date-filter" className="filter-select">
              <option>All Dates</option>
              <option>Today</option>
              <option>This Week</option>
              <option>This Month</option>
              <option>Upcoming</option>
              <option>Past</option>
            </select>
          </div>
          <div className="filter-group">
            <label htmlFor="category-filter" className="filter-label">Category</label>
            <select id="category-filter" className="filter-select">
              <option>All Categories</option>
              <option>Social</option>
              <option>Fundraiser</option>
              <option>Yard Sale</option>
              <option>Meeting</option>
              <option>Sports</option>
            </select>
          </div>
          <div className="filter-group">
            <label htmlFor="distance-filter" className="filter-label">Distance</label>
            <select id="distance-filter" className="filter-select">
              <option>Any Distance</option>
              <option>Within 1 block</option>
              <option>Within 5 blocks</option>
              <option>Within 1 mile</option>
            </select>
          </div>
        </div>
        <div className="events-list">
          {/* ...event cards... */}
          <div className="event-card featured">
            <div className="event-image" style={{backgroundImage: "url('https://via.placeholder.com/400x200')"}}>
              <span className="featured-badge">Featured</span>
            </div>
            <div className="event-details">
              <div className="event-date">
                <span className="day">15</span>
                <span className="month">Jun</span>
              </div>
              <div className="event-info">
                <h3>Maple Street Block Party 2023</h3>
                <div className="event-meta">
                  <span>🎉 Social</span>
                  <span>📍 Maple Street Park</span>
                  <span>🕒 3:00 PM - 8:00 PM</span>
                </div>
                <p>Our annual neighborhood block party with food, games, and music for all ages. Please bring a dish to share!</p>
                <div className="event-stats">
                  <span>👥 35 attending</span>
                  <span>💬 12 comments</span>
                </div>
                <div className="event-actions">
                  <button className="btn btn-primary">RSVP</button>
                  <button className="btn btn-outline">Details</button>
                </div>
              </div>
            </div>
          </div>
          <div className="event-card">
            <div className="event-image" style={{backgroundImage: "url('https://via.placeholder.com/400x200')"}}></div>
            <div className="event-details">
              <div className="event-date">
                <span className="day">22</span>
                <span className="month">Jun</span>
              </div>
              <div className="event-info">
                <h3>Community Yard Sale</h3>
                <div className="event-meta">
                  <span>🛍️ Yard Sale</span>
                  <span>📍 123 Maple Street</span>
                  <span>🕒 8:00 AM - 2:00 PM</span>
                </div>
                <p>Multi-family yard sale with furniture, clothes, toys, and more. Early birds welcome!</p>
                <div className="event-stats">
                  <span>👥 12 attending</span>
                  <span>💬 5 comments</span>
                </div>
                <div className="event-actions">
                  <button className="btn btn-primary">RSVP</button>
                  <button className="btn btn-outline">Details</button>
                </div>
              </div>
            </div>
          </div>
          <div className="event-card">
            <div className="event-image" style={{backgroundImage: "url('https://via.placeholder.com/400x200')"}}></div>
            <div className="event-details">
              <div className="event-date">
                <span className="day">28</span>
                <span className="month">Jun</span>
              </div>
              <div className="event-info">
                <h3>Neighborhood Watch Meeting</h3>
                <div className="event-meta">
                  <span>🏘️ Meeting</span>
                  <span>📍 Community Center</span>
                  <span>🕒 6:30 PM - 8:00 PM</span>
                </div>
                <p>Quarterly meeting to discuss neighborhood safety concerns and initiatives with local police.</p>
                <div className="event-stats">
                  <span>👥 18 attending</span>
                  <span>💬 3 comments</span>
                </div>
                <div className="event-actions">
                  <button className="btn btn-primary">RSVP</button>
                  <button className="btn btn-outline">Details</button>
                </div>
              </div>
            </div>
          </div>
          <div className="event-card">
            <div className="event-image" style={{backgroundImage: "url('https://via.placeholder.com/400x200')"}}></div>
            <div className="event-details">
              <div className="event-date">
                <span className="day">05</span>
                <span className="month">Jul</span>
              </div>
              <div className="event-info">
                <h3>4th of July BBQ</h3>
                <div className="event-meta">
                  <span>🎉 Social</span>
                  <span>📍 Johnson's Backyard</span>
                  <span>🕒 12:00 PM - 9:00 PM</span>
                </div>
                <p>Annual Independence Day celebration with BBQ, games, and fireworks viewing. Bring your favorite side dish!</p>
                <div className="event-stats">
                  <span>👥 42 attending</span>
                  <span>💬 8 comments</span>
                </div>
                <div className="event-actions">
                  <button className="btn btn-primary">RSVP</button>
                  <button className="btn btn-outline">Details</button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="load-more">
          <button className="btn btn-outline">Load More Events</button>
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

export default ListEvents;
