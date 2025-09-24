import React, { createContext, useContext } from 'react';
import useAuth from '../hooks/useAuth';

const AuthContext = createContext();

export const useAuthContext = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuthContext must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const { user, loading, login: authLogin, register, logout: authLogout } = useAuth();

  const login = async (email, password) => {
    const response = await authLogin(email, password);
    return response;
  };

  const logout = async () => {
    await authLogout();
  };

  const getRole = (user) => {
    if (!user) return null;
    if (user.becRole === 'BEC Committee') return 'bec_committee';
    if (user.becRole === 'NEC Member') return 'nec_member';
    if (user.becRole === 'Master Admin') return 'master_admin';
    if (user.becRole === 'Sponsor') return 'sponsor';
    return 'student';
  };

  const role = getRole(user);

  const hasPermission = (requiredRole) => {
    const roleHierarchy = {
      'student': 1,
      'bec_committee': 2,
      'nec_member': 3,
      'master_admin': 5,
      'sponsor': 1
    };
    return roleHierarchy[role] >= roleHierarchy[requiredRole];
  };

  const isMasterAdmin = () => role === 'master_admin';
  const isAdmin = () => ['bec_committee', 'nec_member', 'master_admin'].includes(role);
  const isStudent = () => role === 'student';

  return (
    <AuthContext.Provider value={{
      user,
      role,
      loading,
      login,
      register,
      logout,
      hasPermission,
      isMasterAdmin,
      isAdmin,
      isStudent
    }}>
      {children}
    </AuthContext.Provider>
  );
};