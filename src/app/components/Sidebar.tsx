import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { 
  LayoutDashboard, 
  Users, 
  Package, 
  Video, 
  Gift,
  Bell,
  User,
  LogOut
} from 'lucide-react';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from './ui/alert-dialog';

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { logout } = useAuth();
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const menuItems = [
    { icon: LayoutDashboard, label: 'ダッシュボード', path: '/dashboard' },
    { icon: Users, label: 'ユーザー管理', path: '/users' },
    { icon: Package, label: '商品データ', path: '/products' },
    { icon: Video, label: '動画管理', path: '/videos' },
    { icon: User, label: 'キャラクター管理', path: '/characters' },
    { icon: Gift, label: '特典管理', path: '/rewards' },
    { icon: Bell, label: 'プッシュ通知', path: '/notifications' },
  ];

  const isActive = (path: string) => {
    // キャラクター管理関連のパスの処理
    if (path === '/characters') {
      return location.pathname.startsWith('/characters');
    }
    // 商品関連のパスは /products で始まる場合にアクティブにする
    if (path === '/products') {
      return location.pathname.startsWith('/products');
    }
    // ユーザー関連のパスは /users で始まる場合にアクティブにする
    if (path === '/users') {
      return location.pathname.startsWith('/users');
    }
    // 動画関連のパスは /videos で始まる場合にアクティブにする
    if (path === '/videos') {
      return location.pathname.startsWith('/videos');
    }
    // 特典関連のパスは /rewards で始まる場合にアクティブにする
    if (path === '/rewards') {
      return location.pathname.startsWith('/rewards');
    }
    return location.pathname === path;
  };

  return (
    <div className="w-64 bg-slate-800 text-white h-screen flex flex-col fixed left-0 top-0">
      {/* ヘッダー */}
      <div className="p-6 border-b border-slate-700">
        <div className="text-2xl">RE+MENS</div>
        <div className="text-sm text-slate-400 mt-1">管理システム</div>
      </div>

      {/* メニュー */}
      <nav className="flex-1 py-6">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.path}
              onClick={() => navigate(item.path)}
              className={`w-full flex items-center gap-3 px-6 py-3 transition-colors ${
                isActive(item.path)
                  ? 'bg-cyan-500 text-white'
                  : 'text-slate-300 hover:bg-slate-700'
              }`}
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      {/* フッター */}
      <div className="p-6 border-t border-slate-700">
        <button
          onClick={() => setShowLogoutConfirm(true)}
          className="w-full flex items-center gap-3 px-4 py-2 text-slate-300 hover:bg-slate-700 rounded-lg transition-colors"
        >
          <LogOut size={20} />
          <span>ログアウト</span>
        </button>
      </div>

      {/* ログアウト確認ダイアログ */}
      <AlertDialog open={showLogoutConfirm} onOpenChange={setShowLogoutConfirm}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>ログアウトの確認</AlertDialogTitle>
            <AlertDialogDescription>本当にログアウトしますか？</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setShowLogoutConfirm(false)}>いいえ</AlertDialogCancel>
            <AlertDialogAction onClick={() => {
              setShowLogoutConfirm(false);
              logout();
              navigate('/login');
            }}>はい</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}