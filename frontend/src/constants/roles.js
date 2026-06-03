export const ROLES = {
  ADMIN: 'admin',
  CUSTOMER: 'customer',
};

export const isAdminRole = (role) => role === ROLES.ADMIN;
export const isCustomerRole = (role) => role === ROLES.CUSTOMER;
