import React, { createContext, useState, useContext } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  // 初期値はソースの規定通り null または初期値 0 を想定 [1, 2]
  const [userInfo, setUserInfo] = useState(null);

  const login = (userData) => {
    setUserInfo({
      id: userData.id,
      name: userData.name,
      points: userData.points, // INT型 [1, 4]
      streak_days: userData.streak_days, // INT型 [1, 4]
      event_date: userData.event_date // DATE型 (YYYY-MM-DD) [1, 5]
    });
  };

  const logout = () => setUserInfo(null);

  return (
    <AuthContext.Provider value={{ userInfo, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext); // [2]