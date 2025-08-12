import React from 'react';
import { Link } from 'react-router-dom';

const Chat = () => (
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

    <main className="chat-page">
      <div className="container">
        <div className="chat-header">
          <Link to="/messages/inbox" className="btn btn-outline back-btn">← Back to Inbox</Link>
          <h1>Chat with Sarah Johnson</h1>
        </div>
        <div className="chat-container">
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
            <div className="message-date">Yesterday</div>
            <div className="message received">
              <div className="message-content">
                <p>Hi John, I was wondering if you could help my mom with some grocery shopping tomorrow?</p>
              </div>
              <div className="message-time">4:30 PM</div>
            </div>
            <div className="message sent">
              <div className="message-content">
                <p>Sure Sarah, I'd be happy to help. What time works for her?</p>
              </div>
              <div className="message-time">4:45 PM</div>
            </div>
            <div className="message received">
              <div className="message-content">
                <p>Anytime after 10am would be great. Here's her list:</p>
                <div className="message-attachment">
                  <span>📝</span>
                  <div>
                    <p className="attachment-name">Grocery List.pdf</p>
                    <small>120 KB</small>
                  </div>
                </div>
              </div>
              <div className="message-time">4:47 PM</div>
            </div>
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

export default Chat;
