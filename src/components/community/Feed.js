
import React from 'react';

const Feed = () => (
  <>
    <header>
      <div className="container">
        <nav>
          <a href="../index.html" className="logo">The <span>NeighbourNet</span></a>
          <ul className="nav-links">
            <li><a href="../dashboard.html">Dashboard</a></li>
            <li><a href="feed.html" className="active">Community</a></li>
            <li><a href="../events/list.html">Events</a></li>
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

    <main className="community-page">
      <div className="container">
        <div className="community-header">
          <h1>Community Feed</h1>
          <div className="feed-controls">
            <div className="filter-dropdown">
              <select className="form-control">
                <option>All Categories</option>
                <option>Announcements</option>
                <option>Help Requests</option>
                <option>Recommendations</option>
                <option>Safety Alerts</option>
                <option>Lost & Found</option>
              </select>
            </div>
            <button className="btn btn-primary">Create Post</button>
          </div>
        </div>
        <div className="community-grid">
          <div className="feed-main">
            <div className="create-post-card">
              <div className="post-author">
                <img src="https://via.placeholder.com/50" alt="User" className="author-avatar" />
                <input type="text" placeholder="What's happening in the neighborhood?" className="post-input" />
              </div>
              <div className="post-actions">
                <div className="action-buttons">
                  <button className="btn-icon">📷 Photo</button>
                  <button className="btn-icon">🎉 Event</button>
                  <button className="btn-icon">📢 Announcement</button>
                </div>
                <button className="btn btn-primary btn-sm">Post</button>
              </div>
            </div>
            <div className="feed-sort">
              <button className="sort-btn active">Newest</button>
              <button className="sort-btn">Popular</button>
              <button className="sort-btn">Nearby</button>
            </div>
            {/* ...post cards... */}
            <div className="post-card">
              <div className="post-header">
                <img src="https://via.placeholder.com/50" alt="Sarah J." className="post-avatar" />
                <div className="post-author-info">
                  <h4>Sarah Johnson</h4>
                  <small>2 hours ago · Announcement</small>
                </div>
                <button className="post-menu">⋮</button>
              </div>
              <div className="post-content">
                <p>Our annual block party is coming up next Saturday! Please RSVP so we can plan accordingly. There will be food, games, and music for all ages.</p>
                <div className="post-image">
                  <img src="https://via.placeholder.com/600x300" alt="Block Party" />
                </div>
              </div>
              <div className="post-stats">
                <span>👍 12 likes</span>
                <span>💬 5 comments</span>
              </div>
              <div className="post-actions">
                <button className="btn-action">👍 Like</button>
                <button className="btn-action">💬 Comment</button>
                <button className="btn-action">↗️ Share</button>
              </div>
            </div>
            <div className="post-card">
              <div className="post-header">
                <img src="https://via.placeholder.com/50" alt="Michael T." className="post-avatar" />
                <div className="post-author-info">
                  <h4>Michael Thompson</h4>
                  <small>5 hours ago · Help Request</small>
                </div>
                <button className="post-menu">⋮</button>
              </div>
              <div className="post-content">
                <p>Does anyone have a ladder I could borrow for a day? Need to clean my gutters. Will return it the same day!</p>
                <div className="post-tags">
                  <span className="tag">Tools</span>
                  <span className="tag">Borrow</span>
                </div>
              </div>
              <div className="post-stats">
                <span>👍 8 likes</span>
                <span>💬 3 comments</span>
              </div>
              <div className="post-actions">
                <button className="btn-action">👍 Like</button>
                <button className="btn-action">💬 Comment</button>
                <button className="btn-action">↗️ Share</button>
              </div>
            </div>
            <div className="post-card">
              <div className="post-header">
                <img src="https://via.placeholder.com/50" alt="Priya K." className="post-avatar" />
                <div className="post-author-info">
                  <h4>Priya Kumar</h4>
                  <small>1 day ago · Recommendation</small>
                </div>
                <button className="post-menu">⋮</button>
              </div>
              <div className="post-content">
                <p>Just wanted to recommend the new bakery on Elm Street - their sourdough bread is amazing! They also give 10% discount if you mention you're from the neighborhood.</p>
              </div>
              <div className="post-stats">
                <span>👍 15 likes</span>
                <span>💬 7 comments</span>
              </div>
              <div className="post-actions">
                <button className="btn-action">👍 Like</button>
                <button className="btn-action">💬 Comment</button>
                <button className="btn-action">↗️ Share</button>
              </div>
            </div>
            <div className="post-card">
              <div className="post-header">
                <img src="https://via.placeholder.com/50" alt="David L." className="post-avatar" />
                <div className="post-author-info">
                  <h4>David Lee</h4>
                  <small>2 days ago · Safety Alert</small>
                </div>
                <button className="post-menu">⋮</button>
              </div>
              <div className="post-content">
                <p>Heads up neighbors - there was a break-in attempt on Maple Street last night around 2am. The police were called and the suspect fled. Please be vigilant and report any suspicious activity.</p>
                <div className="post-image">
                  <img src="https://via.placeholder.com/600x300" alt="Safety Alert" />
                </div>
              </div>
              <div className="post-stats">
                <span>👍 24 likes</span>
                <span>💬 12 comments</span>
              </div>
              <div className="post-actions">
                <button className="btn-action">👍 Like</button>
                <button className="btn-action">💬 Comment</button>
                <button className="btn-action">↗️ Share</button>
              </div>
            </div>
            <div className="load-more">
              <button className="btn btn-outline">Load More Posts</button>
            </div>
          </div>
          <aside className="feed-sidebar">
            <div className="sidebar-card">
              <h3>Community Guidelines</h3>
              <ul className="guidelines-list">
                <li>Be kind and respectful</li>
                <li>No spam or advertisements</li>
                <li>Keep posts relevant to the neighborhood</li>
                <li>Report any inappropriate content</li>
              </ul>
              <a href="#" className="btn btn-outline w-100 mt-2">Read Full Guidelines</a>
            </div>
            <div className="sidebar-card">
              <h3>Top Contributors</h3>
              <div className="contributors-list">
                <div className="contributor">
                  <img src="https://via.placeholder.com/40" alt="Sarah J." className="contributor-avatar" />
                  <div>
                    <h4>Sarah Johnson</h4>
                    <small>42 posts</small>
                  </div>
                </div>
                <div className="contributor">
                  <img src="https://via.placeholder.com/40" alt="John D." className="contributor-avatar" />
                  <div>
                    <h4>John Doe</h4>
                    <small>35 posts</small>
                  </div>
                </div>
                <div className="contributor">
                  <img src="https://via.placeholder.com/40" alt="Maria G." className="contributor-avatar" />
                  <div>
                    <h4>Maria Garcia</h4>
                    <small>28 posts</small>
                  </div>
                </div>
              </div>
            </div>
            <div className="sidebar-card">
              <h3>Neighborhood Stats</h3>
              <div className="stats-grid">
                <div className="stat-item">
                  <span className="stat-number">1,245</span>
                  <span className="stat-label">Members</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">42</span>
                  <span className="stat-label">Events this month</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">87%</span>
                  <span className="stat-label">Active members</span>
                </div>
                <div className="stat-item">
                  <span className="stat-number">156</span>
                  <span className="stat-label">Helps this week</span>
                </div>
              </div>
            </div>
          </aside>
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
              <li><a href="feed.html">Community</a></li>
              <li><a href="../events/list.html">Events</a></li>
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

export default Feed;
