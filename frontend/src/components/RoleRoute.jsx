import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { ROLES, isAdminRole, isCustomerRole } from '../constants/roles';
import Spinner from './common/Spinner';

const RoleRoute = ({ children, role }) => {
  const { isAuthenticated, loading, profile } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-luxury-gray">
        <Spinner size="lg" color="farm-green" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <Navigate to="/login" replace state={{ from: location.pathname + location.search }} />
    );
  }

  if (!profile) {
    return <Navigate to="/login" replace />;
  }

  if (role === ROLES.ADMIN && !isAdminRole(profile.role)) {
    if (isCustomerRole(profile.role)) {
      return <Navigate to="/dashboard" replace />;
    }
    return <Navigate to="/login" replace />;
  }

  if (role === ROLES.CUSTOMER && !isCustomerRole(profile.role)) {
    if (isAdminRole(profile.role)) {
      return <Navigate to="/admin" replace />;
    }
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default RoleRoute;
