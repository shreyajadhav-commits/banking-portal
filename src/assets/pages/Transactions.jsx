import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { deposit, withdraw } from '../redux/authSlice';

const Transactions = () => {
  const { user, transactions } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const [amount, setAmount] = useState('');

  const handleAction = (type) => {
    const num = parseFloat(amount);
    if (!num || num <= 0) return alert("Enter a valid amount");
    
    if (type === 'WITHDRAW' && num > user.balance) {
      return alert("Insufficient funds");
    }

    type === 'DEPOSIT' ? dispatch(deposit(num)) : dispatch(withdraw(num));
    setAmount('');
  };

  return (
    <div className="dashboard-container">
      {/* Sidebar (Keeping it consistent with Dashboard) */}
      <aside className="sidebar">
        <div className="logo">🏦 SECURE BANK</div>
        <nav className="nav-menu">
          <button className="nav-item" onClick={() => window.history.back()}>📊 Overview</button>
          <button className="nav-item active">💸 Transactions</button>
        </nav>
      </aside>

      <main className="main-content">
        <header className="top-bar">
          <h2>Financial Actions</h2>
        </header>

        <div className="transaction-controls">
          <div className="balance-info">
            <p>Available Balance</p>
            <h2>${user?.balance?.toLocaleString()}</h2>
          </div>
          <div className="action-form">
            <input 
              type="number" 
              placeholder="Amount" 
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="amount-input"
            />
            <button className="dep-btn" onClick={() => handleAction('DEPOSIT')}>Deposit</button>
            <button className="wit-btn" onClick={() => handleAction('WITHDRAW')}>Withdraw</button>
          </div>
        </div>

        <div className="history-section">
          <h3>Recent History</h3>
          <table className="transaction-table">
            <thead>
              <tr>
                <th>Type</th>
                <th>Description</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>
{transactions.map((t) => (
  <tr key={t.id}>
    <td>{t.date}</td>
    <td>{t.description}</td>
    {/* Dynamic styling based on DEPOSIT or WITHDRAW */}
    <td className={`amount-cell ${t.type === 'DEPOSIT' ? 'text-deposit' : 'text-withdraw'}`}>
      {t.type === 'DEPOSIT' ? '+' : '-'} ${Number(t.amount).toLocaleString()}
    </td>
    <td>
      <span className={`status-badge ${t.type.toLowerCase()}`}>
        {t.type}
      </span>
    </td>
  </tr>
))}           </tbody>
          </table>
        </div>
      </main>
    </div>
  );
};

export default Transactions;