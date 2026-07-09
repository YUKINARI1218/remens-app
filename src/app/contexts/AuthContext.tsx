import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type UserType = 'admin' | 'user';

// 新しく「ユーザー情報」の型を定義
export interface UserInfo {
  id: number;
  name: string;
  email: string;
  role: string;
  points: number;
  streak_days: number;       // ★追加
  event_date: string | null; // ★追加
}

interface AuthContextType {
  isAuthenticated: boolean;
  userType: UserType | null;
  userInfo: UserInfo | null; // 追加: ユーザー情報
  login: (type: UserType, user: UserInfo) => void; // 変更: ログイン時にユーザー情報も受け取る
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isAuthenticated, setIsAuthenticated] = useState(() => {
    return localStorage.getItem('re_mens_isAuthenticated') === 'true';
  });
  
  const [userType, setUserType] = useState<UserType | null>(() => {
    const saved = localStorage.getItem('re_mens_userType');
    return saved === 'admin' || saved === 'user' ? saved : null;
  });

  // 追加: ユーザー情報を復元する処理
  const [userInfo, setUserInfo] = useState<UserInfo | null>(() => {
    const saved = localStorage.getItem('re_mens_userInfo');
    return saved ? JSON.parse(saved) : null;
  });
useEffect(() => {
  setIsAuthenticated(false);
  setUserType(null);
  setUserInfo(null);

  localStorage.removeItem('re_mens_isAuthenticated');
  localStorage.removeItem('re_mens_userType');
  localStorage.removeItem('re_mens_userInfo');
}, []);
  // 変更: ログイン処理
  const login = (type: UserType, user: UserInfo) => {
    setIsAuthenticated(true);
    setUserType(type);
    setUserInfo(user); // 追加
    localStorage.setItem('re_mens_isAuthenticated', 'true');
    localStorage.setItem('re_mens_userType', type);
    localStorage.setItem('re_mens_userInfo', JSON.stringify(user)); // 追加: ユーザー情報を保存
  };

  const logout = () => {
    setIsAuthenticated(false);
    setUserType(null);
    setUserInfo(null); // 追加
    localStorage.removeItem('re_mens_isAuthenticated');
    localStorage.removeItem('re_mens_userType');
    localStorage.removeItem('re_mens_userInfo'); // 追加
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, userType, userInfo, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
