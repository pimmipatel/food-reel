import React from 'react';
import { Link } from 'react-router-dom';
import '../../styles/auth-shared.css';

const ChooseLogin = () => {
  return (
    <div className="auth-page-wrapper">
      <div
        className="auth-card"
        role="region"
        aria-labelledby="choose-login-title"
      >
        <header>
          <h1 id="choose-login-title" className="auth-title">
            Sign In
          </h1>
          <p className="auth-subtitle">
            Welcome back! Select how you want to sign in.
          </p>
        </header>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <Link
            to="/user/login"
            className="auth-submit"
            style={{ textDecoration: 'none' }}
          >
            Sign in as User
          </Link>
          <Link
            to="/food-partner/login"
            className="auth-submit"
            style={{
              textDecoration: 'none',
              background: 'var(--color-surface-alt)',
              color: 'var(--color-text)',
              border: '1px solid var(--color-border)',
            }}
          >
            Sign in as Food Partner
          </Link>
        </div>

        <div className="auth-alt-action" style={{ marginTop: '4px' }}>
          Don't have an account? <Link to="/register">Register now</Link>
        </div>
      </div>
    </div>
  );
};

export default ChooseLogin;
