
import React from 'react';

const Moderation = () => (
  <>
    <header>
      <div className="container">
        <nav>
          <a href="../../index.html" className="logo">The <span>NeighbourNet</span></a>
          <ul className="nav-links">
            <li><a href="../dashboard.html">User Dashboard</a></li>
            <li><a href="dashboard.html">Admin</a></li>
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
          <h1>Content Moderation</h1>
          <p>Review and manage reported content</p>
        </div>
        <div className="admin-grid">
          <aside className="admin-sidebar">
            <div className="admin-profile">
              <img src="https://via.placeholder.com/80" alt="Admin" className="admin-avatar" />
              <h3>Admin User</h3>
              <p>Maple Street Neighborhood</p>
              <div className="admin-stats">
                <div className="stat">
                  <span className="number">24</span>
                  <span className="label">Pending</span>
                </div>
                <div className="stat">
                  <span className="number">156</span>
                  <span className="label">This Week</span>
                </div>
              </div>
            </div>
            <div className="admin-menu">
              <h4>Admin Tools</h4>
              <ul>
                <li><a href="dashboard.html">📊 Dashboard</a></li>
                <li><a href="moderation.html" className="active">🛡️ Moderation</a></li>
                <li><a href="#">👥 User Management</a></li>
                <li><a href="#">🏘️ Neighborhoods</a></li>
                <li><a href="#">📢 Announcements</a></li>
                <li><a href="#">📈 Analytics</a></li>
                <li><a href="#">⚙️ Settings</a></li>
              </ul>
            </div>
          </aside>
          <div className="admin-content">
            <div className="moderation-filters">
              <div className="filter-group">
                <label htmlFor="content-type" className="filter-label">Content Type</label>
                <select id="content-type" className="filter-select">
                  <option>All Types</option>
                  <option>Posts</option>
                  <option>Comments</option>
                  <option>Events</option>
                  <option>Marketplace</option>
                  <option>Help Requests</option>
                  <option>Safety Reports</option>
                  <option>Users</option>
                </select>
              </div>
              <div className="filter-group">
                <label htmlFor="report-type" className="filter-label">Report Reason</label>
                <select id="report-type" className="filter-select">
                  <option>All Reasons</option>
                  <option>Spam</option>
                  <option>Harassment</option>
                  <option>Inappropriate</option>
                  <option>Misinformation</option>
                  <option>Privacy Concern</option>
                  <option>Other</option>
                </select>
              </div>
              <div className="filter-group">
                <label htmlFor="status-filter" className="filter-label">Status</label>
                <select id="status-filter" className="filter-select">
                  <option>Pending Review</option>
                  <option>Approved</option>
                  <option>Removed</option>
                  <option>All</option>
                </select>
              </div>
              <button className="btn btn-primary">Apply Filters</button>
            </div>
            <div className="moderation-list">
              {/* ...moderation items... */}
              <div className="moderation-item">
                <div className="item-header">
                  <span className="badge post">Post</span>
                  <span className="report-reason">Inappropriate Content</span>
                  <span className="report-date">Reported 2 hours ago</span>
                </div>
                <div className="item-content">
                  <div className="content-author">
                    <img src="https://via.placeholder.com/40" alt="User" className="author-avatar" />
                    <div>
                      <h4>John Doe</h4>
                      <small>Posted in Community Feed</small>
                    </div>
                  </div>
                  <div className="content-preview">
                    <p>"This post contains offensive language that violates our community guidelines..."</p>
                  </div>
                  <div className="content-actions">
                    <button className="btn btn-sm btn-danger">Remove</button>
                    <button className="btn btn-sm btn-outline">Edit</button>
                    <button className="btn btn-sm btn-success">Approve</button>
                    <button className="btn btn-sm">View Full Content</button>
                  </div>
                </div>
                <div className="item-footer">
                  <div className="reporter-info">
                    <span>Reported by:</span>
                    <div className="reporter">
                      <img src="https://via.placeholder.com/30" alt="User" className="reporter-avatar" />
                      <span>Sarah Johnson</span>
                    </div>
                  </div>
                  <div className="moderation-notes">
                    <input type="text" placeholder="Add moderation notes..." className="notes-input" />
                    <button className="btn btn-sm btn-outline">Save</button>
                  </div>
                </div>
              </div>
              {/* Repeat for other moderation items... */}
              <div className="moderation-item">
                <div className="item-header">
                  <span className="badge user">User</span>
                  <span className="report-reason">Suspicious Activity</span>
                  <span className="report-date">Reported 5 hours ago</span>
                </div>
                <div className="item-content">
                  <div className="content-author">
                    <img src="https://via.placeholder.com/40" alt="User" className="author-avatar" />
                    <div>
                      <h4>NewUser123</h4>
                      <small>Unverified account</small>
                    </div>
                  </div>
                  <div className="content-preview">
                    <p>"This user has been messaging multiple neighbors with suspicious links..."</p>
                  </div>
                  <div className="content-actions">
                    <button className="btn btn-sm btn-danger">Ban User</button>
                    <button className="btn btn-sm btn-outline">Restrict</button>
                    <button className="btn btn-sm btn-success">Approve</button>
                    <button className="btn btn-sm">View Profile</button>
                  </div>
                </div>
                <div className="item-footer">
                  <div className="reporter-info">
                    <span>Reported by:</span>
                    <div className="reporter">
                      <img src="https://via.placeholder.com/30" alt="User" className="reporter-avatar" />
                      <span>Michael Thompson</span>
                    </div>
                  </div>
                  <div className="moderation-notes">
                    <input type="text" placeholder="Add moderation notes..." className="notes-input" />
                    <button className="btn btn-sm btn-outline">Save</button>
                  </div>
                </div>
              </div>
              <div className="moderation-item">
                <div className="item-header">
                  <span className="badge event">Event</span>
                  <span className="report-reason">Potential Spam</span>
                  <span className="report-date">Reported 1 day ago</span>
                </div>
                <div className="item-content">
                  <div className="content-author">
                    <img src="https://via.placeholder.com/40" alt="User" className="author-avatar" />
                    <div>
                      <h4>Free Electronics Giveaway</h4>
                      <small>Posted by User456</small>
                    </div>
                  </div>
                  <div className="content-preview">
                    <p>"This event promises free electronics but requires personal information..."</p>
                  </div>
                  <div className="content-actions">
                    <button className="btn btn-sm btn-danger">Remove</button>
                    <button className="btn btn-sm btn-outline">Edit</button>
                    <button className="btn btn-sm btn-success">Approve</button>
                    <button className="btn btn-sm">View Event</button>
                  </div>
                </div>
                <div className="item-footer">
                  <div className="reporter-info">
                    <span>Reported by:</span>
                    <div className="reporter">
                      <img src="https://via.placeholder.com/30" alt="User" className="reporter-avatar" />
                      <span>David Lee</span>
                    </div>
                  </div>
                  <div className="moderation-notes">
                    <input type="text" placeholder="Add moderation notes..." className="notes-input" />
                    <button className="btn btn-sm btn-outline">Save</button>
                  </div>
                </div>
              </div>
              <div className="moderation-item">
                <div className="item-header">
                  <span className="badge comment">Comment</span>
                  <span className="report-reason">Harassment</span>
                  <span className="report-date">Reported 2 days ago</span>
                </div>
                <div className="item-content">
                  <div className="content-author">
                    <img src="https://via.placeholder.com/40" alt="User" className="author-avatar" />
                    <div>
                      <h4>James Wilson</h4>
                      <small>Comment on Safety Post</small>
                    </div>
                  </div>
                  <div className="content-preview">
                    <p>"This comment contains personal attacks against another neighbor..."</p>
                  </div>
                  <div className="content-actions">
                    <button className="btn btn-sm btn-danger">Remove</button>
                    <button className="btn btn-sm btn-outline">Warn User</button>
                    <button className="btn btn-sm btn-success">Approve</button>
                    <button className="btn btn-sm">View Context</button>
                  </div>
                </div>
                <div className="item-footer">
                  <div className="reporter-info">
                    <span>Reported by:</span>
                    <div className="reporter">
                      <img src="https://via.placeholder.com/30" alt="User" className="reporter-avatar" />
                      <span>Priya Kumar</span>
                    </div>
                  </div>
                  <div className="moderation-notes">
                    <input type="text" placeholder="Add moderation notes..." className="notes-input" />
                    <button className="btn btn-sm btn-outline">Save</button>
                  </div>
                </div>
              </div>
            </div>
            <div className="pagination">
              <button className="btn btn-outline">Previous</button>
              <span className="page-info">Page 1 of 5</span>
              <button className="btn btn-outline">Next</button>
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

export default Moderation;
