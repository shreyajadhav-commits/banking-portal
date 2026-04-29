
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logout } from '../redux/authSlice';

const Dashboard = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const isAdmin = user?.role === 'ADMIN';

  return (
    <div className="dashboard-container">
      {/* SIDEBAR */}
      <aside className="sidebar">
        <div className="logo">🏦 SECURE BANK</div>
        <nav className="nav-menu">
  <button className="nav-item" onClick={() => navigate('/dashboard')}>📊 Overview</button>
  
  {!isAdmin && (
    <button className="nav-item" onClick={() => navigate('/transactions')}>💸 My Wallet</button>
  )}

  {/* NEW PROFILE BUTTON */}
  <button className="nav-item" onClick={() => navigate('/profile')}>👤 My Profile</button>
  
  {isAdmin && (
    <button className="nav-item">👥 Manage Users</button>
  )}
</nav>
        <button className="logout-btn-sidebar" onClick={() => { dispatch(logout()); navigate('/login'); }}>
          🚪 Logout
        </button>
      </aside>

      {/* MAIN CONTENT */}
      <main className="main-content">
        <header className="top-bar">
          <h2>{isAdmin ? 'System Control' : 'Account Overview'}</h2>
          <div className="user-badge">
            <span className="role-tag" style={{background: isAdmin ? '#ef4444' : '#10b981'}}>{user?.role}</span>
            <strong>{user?.username}</strong>
          </div>
        </header>

        <div className="stats-grid">
          {isAdmin ? (
            /* ADMIN CARDS */
            <>
              <div className="stat-card">
                <span className="stat-label">Server Status</span>
                <h2 style={{color: '#10b981'}}>ONLINE</h2>
              </div>
              <div className="stat-card">
                <span className="stat-label">Active Users</span>
                <h2>1,284</h2>
              </div>
            </>
          ) : (
            /* USER CARDS */
            <>
              <div className="stat-card">
                <span className="stat-label">Total Balance</span>
                <h2 className="balance-amount">${user?.balance?.toLocaleString()}</h2>
              </div>
              <div className="stat-card">
                <span className="stat-label">Daily Limit</span>
                <h2>$2,000</h2>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;