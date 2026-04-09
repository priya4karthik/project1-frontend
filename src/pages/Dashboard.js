import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Dashboard.css';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  const stats = [
    { icon: '🔐', label: 'Auth Method', value: 'JWT Bearer' },
    { icon: '⏰', label: 'Session', value: '60 min token' },
    { icon: '🔄', label: 'Refresh', value: '7 day window' },
    { icon: '🛡️', label: 'Status', value: 'Secure' },
  ];

  return (
    <div className="dashboard">
      <nav className="dashboard-nav">
        <div className="nav-brand">
          <span>🔐</span>
          <span>SecureApp</span>
        </div>
        <div className="nav-user">
          <span className="user-avatar">{user?.username?.[0]?.toUpperCase()}</span>
          <span className="username">{user?.username}</span>
          <button className="btn-logout" onClick={handleLogout}>
            Sign Out
          </button>
        </div>
      </nav>

      <main className="dashboard-main">
        <div className="welcome-section">
          <div className="welcome-badge">✅ Authenticated</div>
          <h1 className="welcome-title">
            Welcome back, <span className="highlight">{user?.username}</span>!
          </h1>
          <p className="welcome-sub">
            You're securely logged in. Your session is protected with JWT authentication.
          </p>
        </div>

        <div className="stats-grid">
          {stats.map((s, i) => (
            <div className="stat-card" key={i}>
              <div className="stat-icon">{s.icon}</div>
              <div className="stat-info">
                <div className="stat-label">{s.label}</div>
                <div className="stat-value">{s.value}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="user-card">
          <h2>Account Details</h2>
          <div className="user-details">
            <div className="detail-row">
              <span className="detail-label">User ID</span>
              <span className="detail-value">#{user?.id}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Username</span>
              <span className="detail-value">{user?.username}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Email</span>
              <span className="detail-value">{user?.email || '—'}</span>
            </div>
            <div className="detail-row">
              <span className="detail-label">Member Since</span>
              <span className="detail-value">
                {user?.date_joined
                  ? new Date(user.date_joined).toLocaleDateString('en-IN', {
                      year: 'numeric', month: 'long', day: 'numeric',
                    })
                  : '—'}
              </span>
            </div>
          </div>
        </div>

        <div className="token-info">
          <h3>🔑 Token Info</h3>
          <p>Access Token: <code>{localStorage.getItem('access_token')?.slice(0, 40)}...</code></p>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
