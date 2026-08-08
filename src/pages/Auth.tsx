import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import heroImage from '../assets/heroImage.png';

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  );
}

function LockIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
    </svg>
  );
}

function EyeIcon({ show }: { show: boolean }) {
  return show ? (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858-5.908a10.007 10.007 0 012.122-.063c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21M3 3l18 18" />
    </svg>
  ) : (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
    </svg>
  );
}

function UserInputIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18">
      <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  );
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18">
      <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" />
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="#1877F2">
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function ShieldCheckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="#5b4de8" strokeWidth="2" width="22" height="22">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
    </svg>
  );
}

function TruckIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="#5b4de8" strokeWidth="2" width="22" height="22">
      <path strokeLinecap="round" strokeLinejoin="round" d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
    </svg>
  );
}

function TagIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="#5b4de8" strokeWidth="2" width="22" height="22">
      <path strokeLinecap="round" strokeLinejoin="round" d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
    </svg>
  );
}

type AuthProps = {
  initialMode?: 'login' | 'signup';
  onLoginSuccess?: (name: string) => void;
};

export default function Auth({ initialMode = 'login', onLoginSuccess }: AuthProps) {
  const location = useLocation();
  const navigate = useNavigate();

  const isSignUpView = location.pathname === '/signup' || initialMode === 'signup';

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [authError, setAuthError] = useState('');
  const [authSuccess, setAuthSuccess] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthSuccess('');

    if (!email.trim() || !password.trim()) {
      setAuthError('Please fill in all required fields.');
      return;
    }

    if (isSignUpView) {
      if (!fullName.trim()) {
        setAuthError('Please enter your full name.');
        return;
      }
      if (password !== confirmPassword) {
        setAuthError('Passwords do not match.');
        return;
      }
      if (!agreeTerms) {
        setAuthError('You must agree to the Terms & Conditions.');
        return;
      }
      setAuthSuccess('Account created successfully! Redirecting...');
      if (onLoginSuccess) onLoginSuccess(fullName);
    } else {
      setAuthSuccess('Logged in successfully! Redirecting...');
      if (onLoginSuccess) onLoginSuccess(email.split('@')[0]);
    }

    setTimeout(() => {
      navigate('/products');
    }, 1200);
  };

  return (
    <section className="auth-page-section page-shell">
      <div className="auth-card-wrapper">
        {/* Left Column: Form Section */}
        <div className="auth-form-column">
          <div className="auth-pill-tag">
            {isSignUpView ? 'Create Account' : 'Welcome Back!'}
          </div>

          <h1 className="auth-title">
            {isSignUpView ? (
              <>
                Sign Up to <span className="purple-text">Get Started</span>
              </>
            ) : (
              <>
                Login to <span className="purple-text">Your Account</span>
              </>
            )}
          </h1>

          <p className="auth-subtitle">
            {isSignUpView
              ? 'Create your account and start your shopping journey with us'
              : 'Login to continue shopping and explore amazing deals'}
          </p>

          {authError && <div className="auth-alert error">{authError}</div>}
          {authSuccess && <div className="auth-alert success">{authSuccess}</div>}

          <form className="auth-form" onSubmit={handleSubmit}>
            {isSignUpView && (
              <div className="form-group">
                <label htmlFor="fullName">Full Name</label>
                <div className="input-icon-wrapper">
                  <span className="input-icon"><UserInputIcon /></span>
                  <input
                    id="fullName"
                    type="text"
                    placeholder="Enter your full name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required={isSignUpView}
                  />
                </div>
              </div>
            )}

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <div className="input-icon-wrapper">
                <span className="input-icon"><MailIcon /></span>
                <input
                  id="email"
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <div className="input-icon-wrapper">
                <span className="input-icon"><LockIcon /></span>
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  placeholder={isSignUpView ? 'Create a password' : 'Enter your password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button
                  type="button"
                  className="eye-toggle-btn"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label="Toggle password visibility"
                >
                  <EyeIcon show={showPassword} />
                </button>
              </div>
            </div>

            {isSignUpView && (
              <div className="form-group">
                <label htmlFor="confirmPassword">Confirm Password</label>
                <div className="input-icon-wrapper">
                  <span className="input-icon"><LockIcon /></span>
                  <input
                    id="confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    placeholder="Confirm your password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    required={isSignUpView}
                  />
                  <button
                    type="button"
                    className="eye-toggle-btn"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    aria-label="Toggle confirm password visibility"
                  >
                    <EyeIcon show={showConfirmPassword} />
                  </button>
                </div>
              </div>
            )}

            {!isSignUpView ? (
              <div className="auth-options-row">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />
                  <span>Remember me</span>
                </label>
                <a href="#forgot" className="forgot-password-link" onClick={(e) => e.preventDefault()}>
                  Forgot password?
                </a>
              </div>
            ) : (
              <div className="auth-terms-row">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    checked={agreeTerms}
                    onChange={(e) => setAgreeTerms(e.target.checked)}
                    required
                  />
                  <span>
                    I agree to the <a href="#terms">Terms & Conditions</a> and <a href="#privacy">Privacy Policy</a>
                  </span>
                </label>
              </div>
            )}

            <button type="submit" className="auth-submit-btn">
              {isSignUpView ? 'Create Account' : 'Login'}
            </button>
          </form>

          <div className="auth-divider">
            <span>or continue with</span>
          </div>

          <div className="social-auth-buttons">
            <button type="button" className="social-btn">
              <GoogleIcon /> Continue with Google
            </button>
            <button type="button" className="social-btn">
              <FacebookIcon /> Continue with Facebook
            </button>
          </div>

          <div className="auth-footer-text">
            {isSignUpView ? (
              <p>
                Already have an account?{' '}
                <Link to="/login" className="auth-switch-link">
                  Login
                </Link>
              </p>
            ) : (
              <p>
                Don't have an account?{' '}
                <Link to="/signup" className="auth-switch-link">
                  Sign up
                </Link>
              </p>
            )}
          </div>
        </div>

        {/* Right Column: Hero Feature Sidebar */}
        <div className="auth-banner-column">
          <div className="auth-hero-backdrop">
            <div className="auth-hero-illustration">
              <img src={heroImage} alt="ShopHub Shopping Experience" />
            </div>
          </div>

          <div className="auth-feature-list">
            <div className="auth-feature-card">
              <div className="feature-icon-circle">
                <ShieldCheckIcon />
              </div>
              <div className="feature-copy">
                <strong>Secure Shopping</strong>
                <p>Your data is 100% safe and secure with us</p>
              </div>
            </div>

            <div className="auth-feature-card">
              <div className="feature-icon-circle">
                <TruckIcon />
              </div>
              <div className="feature-copy">
                <strong>Fast Delivery</strong>
                <p>Get your favorite products delivered quickly</p>
              </div>
            </div>

            <div className="auth-feature-card">
              <div className="feature-icon-circle">
                <TagIcon />
              </div>
              <div className="feature-copy">
                <strong>Best Deals</strong>
                <p>Exclusive offers and deals just for you</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
