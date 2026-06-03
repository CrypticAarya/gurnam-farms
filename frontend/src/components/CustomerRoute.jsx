import RoleRoute from './RoleRoute';
import { ROLES } from '../constants/roles';

const CustomerRoute = ({ children }) => {
  return <RoleRoute role={ROLES.CUSTOMER}>{children}</RoleRoute>;
};

export default CustomerRoute;
