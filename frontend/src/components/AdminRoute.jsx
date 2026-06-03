import RoleRoute from './RoleRoute';
import { ROLES } from '../constants/roles';

const AdminRoute = ({ children }) => {
  return <RoleRoute role={ROLES.ADMIN}>{children}</RoleRoute>;
};

export default AdminRoute;
