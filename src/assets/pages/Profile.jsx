
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const { user } = useSelector((state) => state.auth);
  const navigate = useNavigate();
  const isAdmin = user?.role === 'ADMIN';

  return (
    <div className="dashboard-container">
      {/* Reuse Sidebar structure */}
      <aside className="sidebar">
        <div className="logo">🏦 SECURE BANK</div>
        <nav className="nav-menu">
          <button className="nav-item" onClick={() => navigate('/dashboard')}>📊 Overview</button>
          {!isAdmin && <button className="nav-item" onClick={() => navigate('/transactions')}>💸 My Wallet</button>}
          <button className="nav-item active">👤 My Profile</button>
        </nav>
      </aside>

      <main className="main-content">
        <header className="top-bar">
          <h2>User Profile</h2>
        </header>

        <div className="profile-card">
          <div className="profile-header">
            <div className="profile-avatar">
              {user?.username?.charAt(0).toUpperCase()}
            </div>
            <div className="profile-info">
              <h3>{user?.username}</h3>
              <p className={`role-pill ${isAdmin ? 'admin' : 'user'}`}>{user?.role}</p>
            </div>
          </div>

          <div className="profile-details">
            <div className="detail-item">
              <span>Account Status</span>
              <strong>Verified ✅</strong>
            </div>
            {!isAdmin && (
              <div className="detail-item">
                <span>Total Balance</span>
                <strong>${user?.balance?.toLocaleString()}</strong>
              </div>
            )}
            <div className="detail-item">
              <span>Member Since</span>
              <strong>April 2026</strong>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Profile;