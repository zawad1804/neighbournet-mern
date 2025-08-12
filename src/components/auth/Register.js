
import React from 'react';

const Register = () => (
  <>
    <header>
      <div className="container">
        <nav>
          <a href="../index.html" className="logo">The <span>NeighbourNet</span></a>
          <ul className="nav-links">
            <li><a href="../index.html">Home</a></li>
            <li><a href="login.html">Login</a></li>
          </ul>
        </nav>
      </div>
    </header>

    <main className="auth-page">
      <div className="container">
        <div className="auth-card">
          <h1>Join Your Neighborhood</h1>
          <p className="mt-1">Create an account to connect with your community</p>
          <form className="mt-3">
            <div className="form-group">
              <label htmlFor="fullname" className="form-label">Full Name</label>
              <input type="text" id="fullname" className="form-control" placeholder="John Doe" required />
            </div>
            <div className="form-group">
              <label htmlFor="email" className="form-label">Email Address</label>
              <input type="email" id="email" className="form-control" placeholder="your@email.com" required />
            </div>
            <div className="form-group">
              <label htmlFor="password" className="form-label">Password</label>
              <input type="password" id="password" className="form-control" placeholder="••••••••" required />
              <small className="text-muted">Minimum 8 characters</small>
            </div>
            <div className="form-group">
              <label htmlFor="confirm-password" className="form-label">Confirm Password</label>
              <input type="password" id="confirm-password" className="form-control" placeholder="••••••••" required />
            </div>
            <div className="form-group">
              <label htmlFor="address" className="form-label">Street Address</label>
              <input type="text" id="address" className="form-control" placeholder="123 Main St" required />
              <small className="text-muted">Used to connect you with nearby neighbors</small>
            </div>
            <div className="form-check mt-2">
              <input type="checkbox" id="terms" className="form-check-input" required />
              <label htmlFor="terms" className="form-check-label">I agree to the <a href="#">Terms of Service</a> and <a href="#">Privacy Policy</a></label>
            </div>
            <button type="submit" className="btn btn-primary w-100 mt-3">Create Account</button>
          </form>
          <div className="auth-divider">
            <span>or</span>
          </div>
          <div className="social-login">
            <button className="btn btn-outline w-100 mb-2">
              <img src="https://via.placeholder.com/20" alt="Google" className="social-icon" />
              Continue with Google
            </button>
            <button className="btn btn-outline w-100">
              <img src="https://via.placeholder.com/20" alt="Facebook" className="social-icon" />
              Continue with Facebook
            </button>
          </div>
          <p className="text-center mt-3">Already have an account? <a href="login.html">Login here</a></p>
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
              <li><a href="../index.html#features">Features</a></li>
              <li><a href="../index.html#how-it-works">How It Works</a></li>
            </ul>
          </div>
          <div className="footer-section">
            <h3>Legal</h3>
            <ul>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms of Service</a></li>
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

export default Register;
