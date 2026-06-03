import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { isAdminRole, isCustomerRole } from '../constants/roles';
import Spinner from './common/Spinner';

const GuestRoute = ({ children }) => {
  const { isAuthenticated, loading, profile } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream">
        <Spinner />
      </div>
    );
  }

  if (isAuthenticated && profile) {
    const from = location.state?.from;
    if (from && from !== '/login' && from !== '/signup') {
      return <Navigate to={from} replace />;
    }
    if (isAdminRole(profile.role)) return <Navigate to="/admin" replace />;
    if (isCustomerRole(profile.role)) return <Navigate to="/dashboard" replace />;
  }

  return children;
};

export default GuestRoute;
