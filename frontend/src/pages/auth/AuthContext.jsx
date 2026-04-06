import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [userType, setUserType] = useState(null); // 'user' | 'partner'
  const [loading, setLoading] = useState(true);

  const checkAuth = async () => {
    try {
      setLoading(true);
      // Try checking if it's a food partner first
      const fpRes = await axios.get('http://localhost:3000/api/food-partner/me', { withCredentials: true });
      if (fpRes.data.foodPartner) {
        setUser(fpRes.data.foodPartner);
        setUserType('partner');
      } else {
        // Fallback or Try user check if exists
        setUser(null);
        setUserType(null);
      }
    } catch (err) {
      setUser(null);
      setUserType(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkAuth();
  }, []);

  const login = (userData, type) => {
    setUser(userData);
    setUserType(type);
  };

  const logout = async (type) => {
    try {
      const endpoint = type === 'partner' ? 'food-partner/logout' : 'user/logout';
      await axios.get(`http://localhost:3000/api/auth/${endpoint}`, { withCredentials: true });
      setUser(null);
      setUserType(null);
    } catch (e) {
      console.error('Logout failed', e);
    }
  };

  return (
    <AuthContext.Provider value={{ user, userType, loading, login, logout, checkAuth }}>
      {children}
    </AuthContext.Provider>
  );
};
