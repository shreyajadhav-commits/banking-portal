import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './assets/pages/Login';
import Dashboard from './assets/pages/Dashboard';
import Transactions from './assets/pages/Transactions';
import Profile from './assets/pages/Profile';
import ProtectedRoute from './assets/routes/ProtectedRoute';
import './App.css'

function App() {
  return (
    <Router>
      <Routes>
  {/* Public Route */}
  <Route path="/login" element={<Login />} />

  {/* Internal / Restricted Pages */}
  <Route element={<ProtectedRoute />}>
    <Route path="/dashboard" element={<Dashboard />} />
    <Route path="/profile" element={<Profile />} />
    <Route path="/transactions" element={<Transactions />} />
  </Route>

  {/* Catch-all: Redirect unknown paths to Login */}
  <Route path="*" element={<Navigate to="/login" replace />} />
</Routes>
    </Router>
  );
}

export default App;