import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Home, Scan, Video, Settings as SettingsIcon, Bell } from 'lucide-react';

interface NotificationSettings {
  pushEnabled: boolean;
  videoUnlock: boolean;
  habitReminder: boolean;
  pointsEarned: boolean;
  rewardAvailable: boolean;
  eventReminder: boolean;
}

export default function MobileNotificationSettings() {
  const navigate = useNavigate();
  const [settings, setSettings] = useState<NotificationSettings>({
    pushEnabled: true,
    videoUnlock: true,
    habitReminder: true,
    pointsEarned: true,
    rewardAvailable: false,
    eventReminder: true,
  });

  useEffect(() => {
    // LocalStorageから通知設定を読み込む
    const saved = localStorage.getItem('notificationSettings');
    if (saved) {
      setSettings(JSON.parse(saved));
    }
  }, []);

  const handleToggle = (key: keyof NotificationSettings) => {
    const newSettings = {
      ...settings,
      [key]: !settings[key],
    };
    setSettings(newSettings);
    localStorage.setItem('notificationSettings', JSON.stringify(newSettings));
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50 max-w-md mx-auto">
      {/* ヘッダー */}
      <div className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white p-4 flex items-center gap-3">
        <button
          onClick={() => navigate('/mobile/settings')}
          className="p-2 hover:bg-white/20 rounded-lg transition-colors"
        >
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-xl">通知設定</h1>
      </div>

      {/* メインコンテンツ */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className="bg-white rounded-2xl shadow-md overflow-hidden mb-4">
          {/* プッシュ通知全体 */}
          <div className="p-4 border-b border-gray-100">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Bell className="text-cyan-500" size={24} />
                <div>
                  <h3 className="font-medium text-gray-900">プッシュ通知</h3>
                  <p className="text-xs text-gray-500">すべての通知を受け取る</p>
                </div>
              </div>
              <button
                onClick={() => handleToggle('pushEnabled')}
                className={`relative w-14 h-8 rounded-full transition-colors ${
                  settings.pushEnabled ? 'bg-cyan-500' : 'bg-gray-300'
                }`}
              >
                <div
                  className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform ${
                    settings.pushEnabled ? 'translate-x-6' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* 個別設定 */}
          <div className={settings.pushEnabled ? '' : 'opacity-50 pointer-events-none'}>
            <div className="p-4 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-gray-900">動画アンロック</h3>
                  <p className="text-xs text-gray-500">新しい動画がアンロックされたとき</p>
                </div>
                <button
                  onClick={() => handleToggle('videoUnlock')}
                  className={`relative w-14 h-8 rounded-full transition-colors ${
                    settings.videoUnlock ? 'bg-cyan-500' : 'bg-gray-300'
                  }`}
                >
                  <div
                    className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform ${
                      settings.videoUnlock ? 'translate-x-6' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            </div>

            <div className="p-4 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-gray-900">習慣リマインダー</h3>
                  <p className="text-xs text-gray-500">毎日のタスク完了を促す通知</p>
                </div>
                <button
                  onClick={() => handleToggle('habitReminder')}
                  className={`relative w-14 h-8 rounded-full transition-colors ${
                    settings.habitReminder ? 'bg-cyan-500' : 'bg-gray-300'
                  }`}
                >
                  <div
                    className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform ${
                      settings.habitReminder ? 'translate-x-6' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            </div>

            <div className="p-4 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-gray-900">ポイント獲得</h3>
                  <p className="text-xs text-gray-500">ポイントを獲得したとき</p>
                </div>
                <button
                  onClick={() => handleToggle('pointsEarned')}
                  className={`relative w-14 h-8 rounded-full transition-colors ${
                    settings.pointsEarned ? 'bg-cyan-500' : 'bg-gray-300'
                  }`}
                >
                  <div
                    className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform ${
                      settings.pointsEarned ? 'translate-x-6' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            </div>

            <div className="p-4 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-gray-900">特典交換可能</h3>
                  <p className="text-xs text-gray-500">交換可能な特典があるとき</p>
                </div>
                <button
                  onClick={() => handleToggle('rewardAvailable')}
                  className={`relative w-14 h-8 rounded-full transition-colors ${
                    settings.rewardAvailable ? 'bg-cyan-500' : 'bg-gray-300'
                  }`}
                >
                  <div
                    className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform ${
                      settings.rewardAvailable ? 'translate-x-6' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            </div>

            <div className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-medium text-gray-900">イベントリマインダー</h3>
                  <p className="text-xs text-gray-500">イベント日が近づいたとき</p>
                </div>
                <button
                  onClick={() => handleToggle('eventReminder')}
                  className={`relative w-14 h-8 rounded-full transition-colors ${
                    settings.eventReminder ? 'bg-cyan-500' : 'bg-gray-300'
                  }`}
                >
                  <div
                    className={`absolute top-1 left-1 w-6 h-6 bg-white rounded-full transition-transform ${
                      settings.eventReminder ? 'translate-x-6' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4">
          <p className="text-sm text-blue-800">
            💡 プッシュ通知を有効にすることで、重要な更新情報をリアルタイムで受け取ることができます。
          </p>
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
