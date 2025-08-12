import React from 'react';
import { Link } from 'react-router-dom';

const MarketplaceList = () => (
  <>
    <header>
      <div className="container">
        <nav>
          <Link to="/" className="logo">The <span>NeighbourNet</span></Link>
          <ul className="nav-links">
            <li><Link to="/admin/dashboard">Dashboard</Link></li>
            <li><Link to="/community/feed">Community</Link></li>
            <li><Link to="/events/list">Events</Link></li>
            <li><Link to="/marketplace/list" className="active">Marketplace</Link></li>
            <li><Link to="/help/request">Help</Link></li>
          </ul>
          <div className="user-menu">
            <img src="https://via.placeholder.com/40" alt="User" className="user-avatar" />
            <span className="notification-badge">3</span>
          </div>
        </nav>
      </div>
    </header>

    <main className="marketplace-page">
      <div className="container">
        <div className="marketplace-header">
          <h1>Neighborhood Marketplace</h1>
          <button className="btn btn-primary">Post an Item</button>
        </div>
        <div className="marketplace-tabs">
          <button className="tab-btn active">All Items</button>
          <button className="tab-btn">For Sale</button>
          <button className="tab-btn">Free</button>
          <button className="tab-btn">To Rent</button>
          <button className="tab-btn">Wanted</button>
        </div>
        <div className="marketplace-filters">
          <div className="search-bar">
            <input type="text" placeholder="Search items..." className="search-input" />
            <button className="search-btn">🔍</button>
          </div>
          <div className="filter-group">
            <label htmlFor="category-filter" className="filter-label">Category</label>
            <select id="category-filter" className="filter-select">
              <option>All Categories</option>
              <option>Furniture</option>
              <option>Electronics</option>
              <option>Clothing</option>
              <option>Tools</option>
              <option>Toys</option>
              <option>Books</option>
              <option>Other</option>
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
          <div className="filter-group">
            <label htmlFor="sort-filter" className="filter-label">Sort By</label>
            <select id="sort-filter" className="filter-select">
              <option>Newest First</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Distance: Nearest</option>
            </select>
          </div>
        </div>
        <div className="marketplace-grid">
          {/* Example item cards, can be mapped from data in future */}
          <div className="item-card">
            <div className="item-image" style={{backgroundImage: "url('https://assets.gadgetandgear.com/upload/product/20231014_1697277718_835897.jpeg')"}}>
              <span className="item-tag">For Sale</span>
            </div>
            <div className="item-details">
              <h3>Wooden Dining Table</h3>
              <div className="item-meta">
                <span>🛋️ Furniture</span>
                <span>📍 2 blocks away</span>
              </div>
              <div className="item-price">$120</div>
              <p>Solid oak dining table with 4 chairs. Good condition, minor scratches.</p>
              <div className="item-footer">
                <div className="item-author">
                  <img src="https://via.placeholder.com/30" alt="Sarah J." className="author-avatar" />
                  <span>Sarah J.</span>
                </div>
                <button className="btn btn-outline btn-sm">Contact</button>
              </div>
            </div>
          </div>
          <div className="item-card">
            <div className="item-image" style={{backgroundImage: "url('https://via.placeholder.com/300x200')"}}>
              <span className="item-tag free">Free</span>
            </div>
            <div className="item-details">
              <h3>Children's Books</h3>
              <div className="item-meta">
                <span>📚 Books</span>
                <span>📍 Same block</span>
              </div>
              <div className="item-price">Free</div>
              <p>Collection of 20+ children's books (ages 3-8). My kids have outgrown them.</p>
              <div className="item-footer">
                <div className="item-author">
                  <img src="https://via.placeholder.com/30" alt="Michael T." className="author-avatar" />
                  <span>Michael T.</span>
                </div>
                <button className="btn btn-outline btn-sm">Contact</button>
              </div>
            </div>
          </div>
          <div className="item-card">
            <div className="item-image" style={{backgroundImage: "url('https://via.placeholder.com/300x200')"}}>
              <span className="item-tag rent">To Rent</span>
            </div>
            <div className="item-details">
              <h3>Power Washer</h3>
              <div className="item-meta">
                <span>🛠️ Tools</span>
                <span>📍 3 blocks away</span>
              </div>
              <div className="item-price">$15/day</div>
              <p>Electric power washer available for rent. Perfect for cleaning decks, siding, etc.</p>
              <div className="item-footer">
                <div className="item-author">
                  <img src="https://via.placeholder.com/30" alt="David L." className="author-avatar" />
                  <span>David L.</span>
                </div>
                <button className="btn btn-outline btn-sm">Contact</button>
              </div>
            </div>
          </div>
          <div className="item-card">
            <div className="item-image" style={{backgroundImage: "url('https://via.placeholder.com/300x200')"}}>
              <span className="item-tag wanted">Wanted</span>
            </div>
            <div className="item-details">
              <h3>Standing Desk</h3>
              <div className="item-meta">
                <span>🛋️ Furniture</span>
                <span>📍 Nearby</span>
              </div>
              <div className="item-price">Budget: $100</div>
              <p>Looking for a standing desk in good condition. Height adjustable preferred.</p>
              <div className="item-footer">
                <div className="item-author">
                  <img src="https://via.placeholder.com/30" alt="Priya K." className="author-avatar" />
                  <span>Priya K.</span>
                </div>
                <button className="btn btn-outline btn-sm">Contact</button>
              </div>
            </div>
          </div>
          <div className="item-card">
            <div className="item-image" style={{backgroundImage: "url('https://via.placeholder.com/300x200')"}}>
              <span className="item-tag">For Sale</span>
            </div>
            <div className="item-details">
              <h3>Bicycle</h3>
              <div className="item-meta">
                <span>🚲 Sports</span>
                <span>📍 5 blocks away</span>
              </div>
              <div className="item-price">$75</div>
              <p>Women's hybrid bicycle, size medium. Lightly used, new tires last year.</p>
              <div className="item-footer">
                <div className="item-author">
                  <img src="https://via.placeholder.com/30" alt="Maria G." className="author-avatar" />
                  <span>Maria G.</span>
                </div>
                <button className="btn btn-outline btn-sm">Contact</button>
              </div>
            </div>
          </div>
          <div className="item-card">
            <div className="item-image" style={{backgroundImage: "url('https://via.placeholder.com/300x200')"}}>
              <span className="item-tag barter">Barter</span>
            </div>
            <div className="item-details">
              <h3>Gardening Tools</h3>
              <div className="item-meta">
                <span>🛠️ Tools</span>
                <span>📍 1 mile away</span>
              </div>
              <div className="item-price">Trade for...</div>
              <p>Set of gardening tools (rake, shovel, hoe). Will trade for houseplants or baked goods.</p>
              <div className="item-footer">
                <div className="item-author">
                  <img src="https://via.placeholder.com/30" alt="James W." className="author-avatar" />
                  <span>James W.</span>
                </div>
                <button className="btn btn-outline btn-sm">Contact</button>
              </div>
            </div>
          </div>
        </div>
        <div className="load-more">
          <button className="btn btn-outline">Load More Items</button>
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

export default MarketplaceList;
