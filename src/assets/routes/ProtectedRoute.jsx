import { useSelector } from 'react-redux';
import { Navigate, Outlet, useLocation } from 'react-router-dom';

const ProtectedRoute = () => {
  const { isAuthenticated } = useSelector((state) => state.auth);
  const location = useLocation();

  if (!isAuthenticated) {
    // Redirect them to the login page, but save the current location they 
    // were trying to go to. This is a nice UX touch!
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // If authenticated, render the child routes (Dashboard, Profile, etc.)
  return <Outlet />;
};

export default ProtectedRoute;