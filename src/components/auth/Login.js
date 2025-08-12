
import React from 'react';

const Login = () => (
  <>
    <header>
      <div className="container">
        <nav>
          <a href="../index.html" className="logo">The <span>NeighbourNet</span></a>
          <ul className="nav-links">
            <li><a href="../index.html">Home</a></li>
            <li><a href="register.html">Register</a></li>
          </ul>
        </nav>
      </div>
    </header>

    <main className="auth-page">
      <div className="container">
        <div className="auth-card">
          <h1>Welcome Back</h1>
          <p className="mt-1">Login to connect with your neighbors</p>
          <form className="mt-3">
            <div className="form-group">
              <label htmlFor="email" className="form-label">Email Address</label>
              <input type="email" id="email" className="form-control" placeholder="your@email.com" required />
            </div>
            <div className="form-group">
              <label htmlFor="password" className="form-label">Password</label>
              <input type="password" id="password" className="form-control" placeholder="••••••••" required />
            </div>
            <div className="d-flex justify-between align-center mt-2">
              <div className="form-check">
                <input type="checkbox" id="remember" className="form-check-input" />
                <label htmlFor="remember" className="form-check-label">Remember me</label>
              </div>
              <a href="#" className="text-sm">Forgot password?</a>
            </div>
            <button type="submit" className="btn btn-primary w-100 mt-3">Login</button>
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
          <p className="text-center mt-3">New to NeighbourNet? <a href="register.html">Create an account</a></p>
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

export default Login;
