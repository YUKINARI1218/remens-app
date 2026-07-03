import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, User, Calendar, Bell, LogOut, Home, Scan, Video, Settings as SettingsIcon, Users } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function MobileSettings() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50 max-w-md mx-auto">
      {/* ヘッダー */}
      <div className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white p-4 flex items-center gap-3">
        <button
          onClick={() => navigate('/mobile')}
          className="p-2 hover:bg-white/20 rounded-lg transition-colors"
        >
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-xl">設定</h1>
      </div>

      {/* メインコンテンツ */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="bg-white rounded-2xl shadow-md mb-4 overflow-hidden">
          <button
            onClick={() => navigate('/mobile/settings/profile')}
            className="w-full p-4 flex items-center gap-3 hover:bg-gray-50 transition-colors border-b border-gray-100"
          >
            <User className="text-cyan-500" size={24} />
            <span>ユーザープロフィール</span>
          </button>
          <button
            onClick={() => navigate('/mobile/settings/event-date')}
            className="w-full p-4 flex items-center gap-3 hover:bg-gray-50 transition-colors border-b border-gray-100"
          >
            <Calendar className="text-cyan-500" size={24} />
            <span>イベント日設定</span>
          </button>
          <button
            onClick={() => navigate('/mobile/settings/notifications')}
            className="w-full p-4 flex items-center gap-3 hover:bg-gray-50 transition-colors border-b border-gray-100"
          >
            <Bell className="text-cyan-500" size={24} />
            <span>通知設定</span>
          </button>
          <button
            onClick={() => navigate('/mobile/settings/character')}
            className="w-full p-4 flex items-center gap-3 hover:bg-gray-50 transition-colors"
          >
            <Users className="text-cyan-500" size={24} />
            <span>キャラ変更</span>
          </button>
        </div>

        <div className="bg-white rounded-2xl shadow-md overflow-hidden">
          <button
            onClick={handleLogout}
            className="w-full p-4 flex items-center gap-3 hover:bg-gray-50 transition-colors text-red-600"
          >
            <LogOut size={24} />
            <span>ログアウト</span>
          </button>
        </div>

        <div className="mt-6 text-center text-sm text-gray-500">
          <p>RE+MENS v1.0.0</p>
          <p className="mt-1">© 2024 RE+MENS System</p>
        </div>
      </div>

      {/* フッターナビゲーション */}
      <div className="bg-white border-t border-gray-200 px-6 py-4">
        <div className="flex justify-around items-center">
          <button
            onClick={() => navigate('/mobile')}
            className="flex flex-col items-center gap-1 text-gray-400"
          >
            <Home size={24} />
            <span className="text-xs">ホーム</span>
          </button>
          <button
            onClick={() => navigate('/mobile/scan')}
            className="flex flex-col items-center gap-1 text-gray-400"
          >
            <Scan size={24} />
            <span className="text-xs">スキャン</span>
          </button>
          <button
            onClick={() => navigate('/mobile/videos')}
            className="flex flex-col items-center gap-1 text-gray-400"
          >
            <Video size={24} />
            <span className="text-xs">動画</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-cyan-500">
            <SettingsIcon size={24} />
            <span className="text-xs">設定</span>
          </button>
        </div>
      </div>
    </div>
  );
}
