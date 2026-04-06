import React from 'react';
import { NavLink } from 'react-router-dom';
import '../styles/bottom-nav.css';
import { useAuth } from '../pages/auth/AuthContext';

const BottomNav = () => {
  const { userType } = useAuth();
  const profilePath =
    userType === 'partner' ? '/food-partner/profile' : '/profile';

  return (
    <nav
      className="bottom-nav"
      role="navigation"
      aria-label="Bottom Navigation"
    >
      <div className="bottom-nav__inner">
        {/* Home (Hidden for Partners) */}
        {userType !== 'partner' && (
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `bottom-nav__item ${isActive ? 'is-active' : ''}`
            }
            title="Home"
          >
            <span className="bottom-nav__icon" aria-hidden="true">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 10.5 12 3l9 7.5" />
                <path d="M5 10v10a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V10" />
              </svg>
            </span>
            <span className="bottom-nav__label">Home</span>
          </NavLink>
        )}

        {/* Search */}
        <NavLink
          to="/search"
          className={({ isActive }) =>
            `bottom-nav__item ${isActive ? 'is-active' : ''}`
          }
          title="Search"
        >
          <span className="bottom-nav__icon" aria-hidden="true">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
          </span>
          <span className="bottom-nav__label">Search</span>
        </NavLink>

        {/* Create (Partner Only) */}
        {userType === 'partner' && (
          <NavLink
            to="/create-food"
            className={({ isActive }) =>
              `bottom-nav__item ${isActive ? 'is-active' : ''}`
            }
            title="Create"
          >
            <span className="bottom-nav__icon" aria-hidden="true">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="3" width="18" height="18" rx="2" />
                <path d="M12 8v8" />
                <path d="M8 12h8" />
              </svg>
            </span>
            <span className="bottom-nav__label">Create</span>
          </NavLink>
        )}

        {/* Saved (User only) */}
        {userType === 'user' && (
          <NavLink
            to="/saved"
            className={({ isActive }) =>
              `bottom-nav__item ${isActive ? 'is-active' : ''}`
            }
            title="Saved"
          >
            <span className="bottom-nav__icon" aria-hidden="true">
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M6 3h12a1 1 0 0 1 1 1v17l-7-4-7 4V4a1 1 0 0 1 1-1z" />
              </svg>
            </span>
            <span className="bottom-nav__label">Saved</span>
          </NavLink>
        )}

        {/* Profile */}
        <NavLink
          to={profilePath}
          className={({ isActive }) =>
            `bottom-nav__item ${isActive ? 'is-active' : ''}`
          }
          title="Profile"
        >
          <span className="bottom-nav__icon" aria-hidden="true">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="8" r="4" />
              <path d="M6 20c0-3.3 2.7-6 6-6s6 2.7 6 6" />
            </svg>
          </span>
          <span className="bottom-nav__label">Profile</span>
        </NavLink>
      </div>
    </nav>
  );
};

export default BottomNav;
