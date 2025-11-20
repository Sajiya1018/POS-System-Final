import React, { createContext, useState, useContext } from 'react';

// 1. Context එක හදනවා (Default values දානවා)
const AuthContext = createContext({
  user: null, 
  isAdmin: false, 
  login: () => {}, 
  logout: () => {}, 
  isAuthenticated: false
});

// 2. Provider Component එක
export const AuthProvider = ({ children }) => {
  // localStorage එකෙන් user data අරගෙන මුලින්ම state එක set කරනවා
  const [user, setUser] = useState(() => {
    // Session එක active වුණාට පස්සෙ Log out නොවෙන්න
    const storedUser = localStorage.getItem('posUser'); 
    return storedUser ? JSON.parse(storedUser) : null;
  });

  // Log in කරන function එක
  const login = (userData) => {
    // Database එකෙන් ආපු user data save කරනවා
    localStorage.setItem('posUser', JSON.stringify(userData));
    setUser(userData);
  };

  // Log out කරන function එක
  const logout = () => {
    localStorage.removeItem('posUser');
    setUser(null);
  };

  // 3. User Admin ද කියලා බලනවා (Optional Chaining පාවිච්චි කරලා ආරක්ෂිතව)
  const isAdmin = user?.role === 'admin'; 
  
  const value = {
    user,
    isAdmin,
    login,
    logout,
    isAuthenticated: !!user,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

// 4. Custom Hook එක
export const useAuth = () => {
  // Context එකේ value එක return කරනවා
  return useContext(AuthContext);
};