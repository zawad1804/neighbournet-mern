
import React from 'react';

const Dashboard = () => (
  <>
    <header>
      <div className="container">
        <nav>
          <a href="../../index.html" className="logo">The <span>NeighbourNet</span></a>
          <ul className="nav-links">
            <li><a href="../dashboard.html">User Dashboard</a></li>
            <li><a href="dashboard.html" className="active">Admin</a></li>
          </ul>
          <div className="user-menu">
            <img src="https://via.placeholder.com/40" alt="Admin" className="user-avatar" />
          </div>
        </nav>
      </div>
    </header>

    <main className="admin-page">
      <div className="container">
        <div className="admin-header">
          <h1>Admin Dashboard</h1>
          <p>Manage your neighborhood's NeighbourNet community</p>
        </div>
        <div className="admin-grid">
          <aside className="admin-sidebar">
            <div className="admin-profile">
              <img src="https://via.placeholder.com/80" alt="Admin" className="admin-avatar" />
              <h3>Admin User</h3>
              <p>Maple Street Neighborhood</p>
              <div className="admin-stats">
                <div className="stat">
                  <span className="number">1,245</span>
                  <span className="label">Members</span>
                </div>
                <div className="stat">
                  <span className="number">42</span>
                  <span className="label">Blocks</span>
                </div>
              </div>
            </div>
            <div className="admin-menu">
              <h4>Admin Tools</h4>
              <ul>
                <li><a href="dashboard.html" className="active">📊 Dashboard</a></li>
                <li><a href="moderation.html">🛡️ Moderation</a></li>
                <li><a href="#">👥 User Management</a></li>
                <li><a href="#">🏘️ Neighborhoods</a></li>
                <li><a href="#">📢 Announcements</a></li>
                <li><a href="#">📈 Analytics</a></li>
                <li><a href="#">⚙️ Settings</a></li>
              </ul>
            </div>
          </aside>
          <div className="admin-content">
            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon">👥</div>
                <div className="stat-info">
                  <h3>New Members</h3>
                  <p className="stat-number">24</p>
                  <p className="stat-change positive">↑ 12% from last week</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">📢</div>
                <div className="stat-info">
                  <h3>Posts This Week</h3>
                  <p className="stat-number">156</p>
                  <p className="stat-change positive">↑ 8% from last week</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">🤝</div>
                <div className="stat-info">
                  <h3>Help Requests</h3>
                  <p className="stat-number">42</p>
                  <p className="stat-change neutral">→ Same as last week</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">🚨</div>
                <div className="stat-info">
                  <h3>Safety Reports</h3>
                  <p className="stat-number">7</p>
                  <p className="stat-change negative">↓ 3 from last week</p>
                </div>
              </div>
            </div>
            <div className="admin-section">
              <div className="section-header">
                <h2>Recent Activity Needing Attention</h2>
                <a href="moderation.html" className="btn btn-outline">View All</a>
              </div>
              <div className="activity-table">
                <div className="table-header">
                  <div className="col">Type</div>
                  <div className="col">Content</div>
                  <div className="col">Reported By</div>
                  <div className="col">Date</div>
                  <div className="col">Actions</div>
                </div>
                {/* ...table rows... */}
                <div className="table-row">
                  <div className="col">
                    <span className="badge post">Post</span>
                  </div>
                  <div className="col">
                    <p className="content-preview">Inappropriate language in community feed</p>
                  </div>
                  <div className="col">
                    <div className="reporter">
                      <img src="https://via.placeholder.com/30" alt="User" className="reporter-avatar" />
                      <span>Sarah J.</span>
                    </div>
                  </div>
                  <div className="col">
                    <span className="date">2 hours ago</span>
                  </div>
                  <div className="col">
                    <button className="btn btn-sm btn-outline">Review</button>
                  </div>
                </div>
                <div className="table-row">
                  <div className="col">
                    <span className="badge user">User</span>
                  </div>
                  <div className="col">
                    <p className="content-preview">New user registration needs verification</p>
                  </div>
                  <div className="col">
                    <div className="reporter">
                      <span>System</span>
                    </div>
                  </div>
                  <div className="col">
                    <span className="date">5 hours ago</span>
                  </div>
                  <div className="col">
                    <button className="btn btn-sm btn-outline">Review</button>
                  </div>
                </div>
                <div className="table-row">
                  <div className="col">
                    <span className="badge event">Event</span>
                  </div>
                  <div className="col">
                    <p className="content-preview">Potential spam event "Free Electronics"</p>
                  </div>
                  <div className="col">
                    <div className="reporter">
                      <img src="https://via.placeholder.com/30" alt="User" className="reporter-avatar" />
                      <span>Michael T.</span>
                    </div>
                  </div>
                  <div className="col">
                    <span className="date">1 day ago</span>
                  </div>
                  <div className="col">
                    <button className="btn btn-sm btn-outline">Review</button>
                  </div>
                </div>
                <div className="table-row">
                  <div className="col">
                    <span className="badge comment">Comment</span>
                  </div>
                  <div className="col">
                    <p className="content-preview">Harassing comment on safety post</p>
                  </div>
                  <div className="col">
                    <div className="reporter">
                      <img src="https://via.placeholder.com/30" alt="User" className="reporter-avatar" />
                      <span>Priya K.</span>
                    </div>
                  </div>
                  <div className="col">
                    <span className="date">2 days ago</span>
                  </div>
                  <div className="col">
                    <button className="btn btn-sm btn-outline">Review</button>
                  </div>
                </div>
              </div>
            </div>
            <div className="admin-section">
              <div className="section-header">
                <h2>Recent New Members</h2>
                <a href="#" className="btn btn-outline">View All</a>
              </div>
              <div className="members-grid">
                <div className="member-card">
                  <img src="https://via.placeholder.com/60" alt="User" className="member-avatar" />
                  <div className="member-info">
                    <h4>Alex Turner</h4>
                    <p className="member-meta">Joined 2 days ago · Maple St</p>
                    <div className="member-actions">
                      <button className="btn btn-sm btn-primary">Verify</button>
                      <button className="btn btn-sm btn-outline">Message</button>
                    </div>
                  </div>
                </div>
                <div className="member-card">
                  <img src="https://via.placeholder.com/60" alt="User" className="member-avatar" />
                  <div className="member-info">
                    <h4>Emma Roberts</h4>
                    <p className="member-meta">Joined 1 week ago · Oak Ave</p>
                    <div className="member-actions">
                      <button className="btn btn-sm btn-primary">Verify</button>
                      <button className="btn btn-sm btn-outline">Message</button>
                    </div>
                  </div>
                </div>
                <div className="member-card">
                  <img src="https://via.placeholder.com/60" alt="User" className="member-avatar" />
                  <div className="member-info">
                    <h4>Ryan Chen</h4>
                    <p className="member-meta">Joined 1 week ago · Pine Rd</p>
                    <div className="member-actions">
                      <button className="btn btn-sm btn-outline" disabled>Verified</button>
                    </div>
                  </div>
                </div>
                <div className="member-card">
                  <img src="https://via.placeholder.com/60" alt="User" className="member-avatar" />
                  <div className="member-info">
                    <h4>Lisa Wong</h4>
                    <p className="member-meta">Joined 2 weeks ago · Maple St</p>
                    <div className="member-actions">
                      <button className="btn btn-sm btn-outline" disabled>Verified</button>
                    </div>
                  </div>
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
              <li><a href="../../index.html">Home</a></li>
              <li><a href="../community/feed.html">Community</a></li>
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

export default Dashboard;
