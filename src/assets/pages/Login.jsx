import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { login } from '../redux/authSlice';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // --- HARDCODED USER DATABASE ---
    const users = [
      { user: 'admin', pass: 'admin123', role: 'ADMIN', bal: 0 },
      { user: 'shreya', pass: 'user123', role: 'USER', bal: 500 }
    ];

    // Find if the typed credentials match our hardcoded list
    const validUser = users.find(
      (u) => u.user === username.toLowerCase() && u.pass === password
    );

    if (validUser) {
      dispatch(login({ 
        username: validUser.user, 
        role: validUser.role, 
        balance: validUser.bal 
      }));
      navigate('/dashboard');
    } else {
      alert("🛑 Access Denied: Invalid Username or Password");
    }
  };

  return (
    <div className="login-page">
      <div className="login-vault-container">
        <h2>🏦 SECURE BANK</h2>
        
        
        <form onSubmit={handleLogin}>
          <input 
            type="text" 
            placeholder="Username" 
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required 
          />
          <input 
            type="password" 
            placeholder="Password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required 
          />
          <button type="submit" className="login-submit-btn">UNLOCK VAULT</button>
        </form>

        
      </div>
    </div>
  );
};

export default Login;