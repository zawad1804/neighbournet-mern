import React from 'react';
import { Link } from 'react-router-dom';

const Inbox = () => (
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

    <main className="messages-page">
      <div className="container">
        <div className="messages-header">
          <h1>Messages</h1>
          <button className="btn btn-primary">New Message</button>
        </div>
        <div className="messages-grid">
          <aside className="conversations-sidebar">
            <div className="search-bar">
              <input type="text" placeholder="Search messages..." className="search-input" />
              <button className="search-btn">🔍</button>
            </div>
            <div className="conversation-list">
              <div className="conversation active">
                <img src="https://via.placeholder.com/50" alt="Sarah J." className="conversation-avatar" />
                <div className="conversation-details">
                  <div className="conversation-header">
                    <h4>Sarah Johnson</h4>
                    <span className="time">2h ago</span>
                  </div>
                  <p className="preview">Thanks for helping with the groceries yesterday!</p>
                  <span className="unread-badge">3</span>
                </div>
              </div>
              <div className="conversation">
                <img src="https://via.placeholder.com/50" alt="Michael T." className="conversation-avatar" />
                <div className="conversation-details">
                  <div className="conversation-header">
                    <h4>Michael Thompson</h4>
                    <span className="time">1d ago</span>
                  </div>
                  <p className="preview">Are you still interested in the lawnmower?</p>
                </div>
              </div>
              <div className="conversation">
                <img src="https://via.placeholder.com/50" alt="Maple St Block" className="conversation-avatar" />
                <div className="conversation-details">
                  <div className="conversation-header">
                    <h4>Maple St Block Party</h4>
                    <span className="time">2d ago</span>
                  </div>
                  <p className="preview">Reminder: Block party this Saturday at 3pm</p>
                </div>
              </div>
              <div className="conversation">
                <img src="https://via.placeholder.com/50" alt="Priya K." className="conversation-avatar" />
                <div className="conversation-details">
                  <div className="conversation-header">
                    <h4>Priya Kumar</h4>
                    <span className="time">3d ago</span>
                  </div>
                  <p className="preview">Could you watch Max for a couple hours on Tuesday?</p>
                </div>
              </div>
              <div className="conversation">
                <img src="https://via.placeholder.com/50" alt="David L." className="conversation-avatar" />
                <div className="conversation-details">
                  <div className="conversation-header">
                    <h4>David Lee</h4>
                    <span className="time">1w ago</span>
                  </div>
                  <p className="preview">Thanks for the tools, they worked great!</p>
                </div>
              </div>
            </div>
          </aside>
          <div className="conversation-view">
            <div className="conversation-header">
              <div className="recipient-info">
                <img src="https://via.placeholder.com/50" alt="Sarah J." className="recipient-avatar" />
                <div>
                  <h3>Sarah Johnson</h3>
                  <p className="status">Active now</p>
                </div>
              </div>
              <div className="conversation-actions">
                <button className="btn-icon">📞</button>
                <button className="btn-icon">🔄</button>
                <button className="btn-icon">⋮</button>
              </div>
            </div>
            <div className="message-history">
              <div className="message-date">Today</div>
              <div className="message received">
                <div className="message-content">
                  <p>Hi John, thanks again for helping with the groceries yesterday!</p>
                </div>
                <div className="message-time">10:30 AM</div>
              </div>
              <div className="message received">
                <div className="message-content">
                  <p>My mom really appreciated it. She said you were very kind.</p>
                </div>
                <div className="message-time">10:31 AM</div>
              </div>
              <div className="message sent">
                <div className="message-content">
                  <p>You're very welcome! Happy to help. How is she doing?</p>
                </div>
                <div className="message-time">10:45 AM</div>
              </div>
              <div className="message received">
                <div className="message-content">
                  <p>Much better now that she has everything she needs. She wanted me to invite you for tea next week if you're free.</p>
                </div>
                <div className="message-time">12:15 PM</div>
              </div>
            </div>
            <div className="message-composer">
              <div className="composer-tools">
                <button className="btn-icon">📎</button>
                <button className="btn-icon">😊</button>
              </div>
              <textarea placeholder="Type your message here..." className="message-input"></textarea>
              <button className="btn btn-primary send-btn">Send</button>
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

export default Inbox;
