import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from './AuthProvider';

export default function NavBar() {
  const { user, setUser, setToken } = useAuth();
  const navigate = useNavigate();
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const logout = async () => {
    try {
      await axios.post('/api/logout');
    } catch (e) {
      // ignore
    }
    localStorage.removeItem('token');
    delete axios.defaults.headers.common['Authorization'];
    setToken(null);
    setUser(null);
    navigate('/login', { replace: true });
  };

  return (
    <nav className="navbar">
      <div className="navbar__inner">
        <div className="navbar__left">
          <Link to="/" className="navbar__brand">FSUU Admin</Link>
          <NavLink to="/" end className={({isActive}) => `navbar__link ${isActive ? 'active' : ''}`}>Dashboard</NavLink>
          <NavLink to="/students" className={({isActive}) => `navbar__link ${isActive ? 'active' : ''}`}>Students</NavLink>
          <NavLink to="/faculty" className={({isActive}) => `navbar__link ${isActive ? 'active' : ''}`}>Faculty</NavLink>
          <NavLink to="/reports" className={({isActive}) => `navbar__link ${isActive ? 'active' : ''}`}>Reports</NavLink>
          <div className="navbar__dropdown" onMouseLeave={() => setSettingsOpen(false)}>
            <button
              className="navbar__link navbar__dropdown-toggle"
              onClick={() => setSettingsOpen((o) => !o)}
            >
              Settings ▾
            </button>
            <div className={`navbar__menu ${settingsOpen ? 'is-open' : ''}`}>
              <Link className="navbar__menu-item" to="/settings/course" onClick={() => setSettingsOpen(false)}>Course</Link>
              <Link className="navbar__menu-item" to="/settings/department" onClick={() => setSettingsOpen(false)}>Department</Link>
              <Link className="navbar__menu-item" to="/settings/archive" onClick={() => setSettingsOpen(false)}>Archive</Link>
              <Link className="navbar__menu-item" to="/settings/calendar" onClick={() => setSettingsOpen(false)}>Calendar</Link>
              <Link className="navbar__menu-item" to="/settings/academic-year" onClick={() => setSettingsOpen(false)}>Academic Year</Link>
            </div>
          </div>
        </div>
        <div className="navbar__right">
          {user ? (
            <div className="navbar__profile" onMouseLeave={() => setProfileOpen(false)}>
              <button className="navbar__avatar" onClick={() => setProfileOpen(o => !o)} title={user.name || user.email}>
                {(user.name || user.email || 'A').charAt(0).toUpperCase()}
              </button>
              <div className={`navbar__menu navbar__menu--right ${profileOpen ? 'is-open' : ''}`}>
                <Link className="navbar__menu-item" to="/my-profile" onClick={() => setProfileOpen(false)}>My Profile</Link>
                <button className="navbar__menu-item navbar__menu-item--btn" onClick={logout}>Logout</button>
              </div>
            </div>
          ) : (
            <Link to="/login" className="navbar__link">Login</Link>
          )}
        </div>
      </div>
    </nav>
  );
}
