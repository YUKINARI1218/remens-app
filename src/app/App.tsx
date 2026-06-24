import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import UserManagement from './components/UserManagement';
import UserDetail from './components/UserDetail';
import ProductList from './components/ProductList';
import ProductNew from './components/ProductNew';
import ProductEdit from './components/ProductEdit';
import CharacterManagement from './components/CharacterManagement';
import CharacterForm from './components/CharacterForm';
import VideoManagement from './components/VideoManagement';
import VideoForm from './components/VideoForm';
import RewardManagement from './components/RewardManagement';
import RewardNew from './components/RewardNew';
import RewardEdit from './components/RewardEdit';
import NotificationSettings from './components/NotificationSettings';
import Settings from './components/Settings';
import NotFound from './components/NotFound';
import MobileHome from './components/MobileHome';
import MobileSettings from './components/MobileSettings';
import MobileScan from './components/MobileScan';
import MobileVideos from './components/MobileVideos';
import MobileHabitLog from './components/MobileHabitLog';
import MobileRewards from './components/MobileRewards';
import MobileVideoPlayer from './components/MobileVideoPlayer';
import MobileUserProfile from './components/MobileUserProfile';
import MobileNotificationSettings from './components/MobileNotificationSettings';
import MobileEventDateSettings from './components/MobileEventDateSettings';
import MobileCharacterSelect from './components/MobileCharacterSelect';

function AppRoutes() {
  const { isAuthenticated, userType, login } = useAuth();

  // 追加: Loginコンポーネントから2つの引数を受け取る関数を作る
  const handleLogin = (type: any, user: any) => {
    login(type, user);
  };

  return (
    <Routes>
      <Route path="/login" element={
        isAuthenticated ? (
          userType === 'admin' ? <Navigate to="/dashboard" /> : <Navigate to="/mobile" />
        ) : (
          <Login onLogin={handleLogin} /> // 変更: login から handleLogin に
        )
      } />
      <Route path="/register" element={
        isAuthenticated ? (
          userType === 'admin' ? <Navigate to="/dashboard" /> : <Navigate to="/mobile" />
        ) : (
          <Register />
        )
      } />
      <Route path="/mobile" element={
        isAuthenticated && userType === 'user' ? <MobileHome /> : <Navigate to="/login" />
      } />
      <Route path="/mobile/settings" element={
        isAuthenticated && userType === 'user' ? <MobileSettings /> : <Navigate to="/login" />
      } />
      <Route path="/mobile/settings/profile" element={
        isAuthenticated && userType === 'user' ? <MobileUserProfile /> : <Navigate to="/login" />
      } />
      <Route path="/mobile/settings/notifications" element={
        isAuthenticated && userType === 'user' ? <MobileNotificationSettings /> : <Navigate to="/login" />
      } />
      <Route path="/mobile/settings/event-date" element={
        isAuthenticated && userType === 'user' ? <MobileEventDateSettings /> : <Navigate to="/login" />
      } />
      <Route path="/mobile/settings/character" element={
        isAuthenticated && userType === 'user' ? <MobileCharacterSelect /> : <Navigate to="/login" />
      } />
      <Route path="/mobile/scan" element={
        isAuthenticated && userType === 'user' ? <MobileScan /> : <Navigate to="/login" />
      } />
      <Route path="/mobile/videos" element={
        isAuthenticated && userType === 'user' ? <MobileVideos /> : <Navigate to="/login" />
      } />
      <Route path="/mobile/videos/:id" element={
        isAuthenticated && userType === 'user' ? <MobileVideoPlayer /> : <Navigate to="/login" />
      } />
      <Route path="/mobile/habit-log" element={
        isAuthenticated && userType === 'user' ? <MobileHabitLog /> : <Navigate to="/login" />
      } />
      <Route path="/mobile/rewards" element={
        isAuthenticated && userType === 'user' ? <MobileRewards /> : <Navigate to="/login" />
      } />
      <Route path="/dashboard" element={
        isAuthenticated && userType === 'admin' ? <Dashboard /> : <Navigate to="/login" />
      } />
      <Route path="/users" element={
        isAuthenticated && userType === 'admin' ? <UserManagement /> : <Navigate to="/login" />
      } />
      <Route path="/users/:id" element={
        isAuthenticated && userType === 'admin' ? <UserDetail /> : <Navigate to="/login" />
      } />
      <Route path="/products" element={
        isAuthenticated && userType === 'admin' ? <ProductList /> : <Navigate to="/login" />
      } />
      <Route path="/products/new" element={
        isAuthenticated && userType === 'admin' ? <ProductNew /> : <Navigate to="/login" />
      } />
      <Route path="/products/:id/edit" element={
        isAuthenticated && userType === 'admin' ? <ProductEdit /> : <Navigate to="/login" />
      } />
      <Route path="/videos" element={
        isAuthenticated && userType === 'admin' ? <VideoManagement /> : <Navigate to="/login" />
      } />
      <Route path="/videos/new" element={
        isAuthenticated && userType === 'admin' ? <VideoForm /> : <Navigate to="/login" />
      } />
      <Route path="/videos/:id/edit" element={
        isAuthenticated && userType === 'admin' ? <VideoForm /> : <Navigate to="/login" />
      } />
      <Route path="/rewards" element={
        isAuthenticated && userType === 'admin' ? <RewardManagement /> : <Navigate to="/login" />
      } />
      <Route path="/rewards/new" element={
        isAuthenticated && userType === 'admin' ? <RewardNew /> : <Navigate to="/login" />
      } />
      <Route path="/rewards/:id/edit" element={
        isAuthenticated && userType === 'admin' ? <RewardEdit /> : <Navigate to="/login" />
      } />
      <Route path="/notifications" element={
        isAuthenticated && userType === 'admin' ? <NotificationSettings /> : <Navigate to="/login" />
      } />
      <Route path="/characters" element={
        isAuthenticated && userType === 'admin' ? <CharacterManagement /> : <Navigate to="/login" />
      } />
      <Route path="/characters/new" element={
        isAuthenticated && userType === 'admin' ? <CharacterForm /> : <Navigate to="/login" />
      } />
      <Route path="/characters/:id/edit" element={
        isAuthenticated && userType === 'admin' ? <CharacterForm /> : <Navigate to="/login" />
      } />
      <Route path="/settings" element={
        isAuthenticated && userType === 'admin' ? <Settings /> : <Navigate to="/login" />
      } />
      <Route path="/" element={
        isAuthenticated ? (
          userType === 'admin' ? <Navigate to="/dashboard" /> : <Navigate to="/mobile" />
        ) : (
          <Navigate to="/login" />
        )
      } />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </AuthProvider>
  );
}