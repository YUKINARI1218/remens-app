import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Home, Scan, Video, LogOut, Settings as SettingsIcon, Gift, BarChart3, QrCode } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function MobileHome() {
  const { logout, userInfo } = useAuth(); // userInfoを追加！
  const navigate = useNavigate();

  // タスクのチェック状態
  const [tasks, setTasks] = useState({
    morning: false,
    toner: false,
    serum: false,
  });

  // ポイントの状態
  const [userPoints, setUserPoints] = useState(1200);
  // ストリーク日数を本物のデータから取得（無ければ0日）
  const streak = userInfo?.streak_days || 0;

  // ランク判定（ストリーク日数ベース）
  const getRank = (days: number) => {
    if (days >= 365) return { label: 'ゴールド', icon: '🥇', next: null, nextDays: null, color: 'from-yellow-400 to-amber-500' };
    if (days >= 100) return { label: 'シルバー', icon: '🥈', next: 'ゴールド', nextDays: 365, color: 'from-gray-300 to-slate-400' };
    return { label: 'ブロンズ', icon: '🥉', next: 'シルバー', nextDays: 100, color: 'from-amber-600 to-orange-700' };
  };

  const rank = getRank(streak);

  // イベント日までの日数を本物のデータから逆算する
  const [daysUntilEvent, setDaysUntilEvent] = useState(0);

  useEffect(() => {
    const eventDate = userInfo?.event_date; // データベースから届いた日付（YYYY-MM-DD）
    if (eventDate) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);

      const event = new Date(eventDate);
      event.setHours(0, 0, 0, 0);

      const diffTime = event.getTime() - today.getTime();
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      setDaysUntilEvent(diffDays > 0 ? diffDays : 0);
    } else {
      setDaysUntilEvent(0); // 日付が未設定なら0日
    }
  }, [userInfo]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const toggleTask = (taskKey: keyof typeof tasks) => {
    setTasks(prev => ({
      ...prev,
      [taskKey]: !prev[taskKey]
    }));
  };

  return (
    <div className="flex flex-col h-screen bg-gradient-to-b from-cyan-50 to-white max-w-md mx-auto">
      {/* ヘッダー */}
      <div className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white p-6 pb-8 rounded-b-3xl shadow-lg">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl">RE+MENS</h1>
          <div className="flex gap-2">
            <button
              onClick={() => navigate('/mobile/settings')}
              className="p-2 hover:bg-white/20 rounded-lg transition-colors"
            >
              <SettingsIcon size={20} />
            </button>
            <button
              onClick={handleLogout}
              className="p-2 hover:bg-white/20 rounded-lg transition-colors"
            >
              <LogOut size={20} />
            </button>
          </div>
        </div>

        <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4">
          {/* ランクバッジ */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="text-2xl">{rank.icon}</span>
              <div>
                <div className="text-xs opacity-80">現在のランク</div>
                <div className={`inline-flex items-center px-3 py-0.5 rounded-full text-sm font-bold bg-gradient-to-r ${rank.color} text-white shadow`}>
                  {rank.label}
                </div>
              </div>
            </div>
            {rank.next && (
              <div className="text-right">
                <div className="text-xs opacity-80">次のランクまで</div>
                <div className="text-sm font-semibold">あと {rank.nextDays! - streak} 日</div>
              </div>
            )}
          </div>
          {/* ランク進捗バー */}
          {rank.next && (
            <div className="mb-3">
              <div className="w-full bg-white/30 rounded-full h-1.5">
                <div
                  className="bg-white rounded-full h-1.5 transition-all"
                  style={{
                    width: `${Math.min(100, (streak / rank.nextDays!) * 100)}%`
                  }}
                />
              </div>
              <div className="flex justify-between text-xs opacity-75 mt-0.5">
                <span>🔥 {streak}日</span>
                <span>{rank.next}: {rank.nextDays!}日</span>
              </div>
            </div>
          )}
          <div className="flex items-end justify-between">
            <div>
              <div className="text-sm opacity-90 mb-1">イベントまで</div>
              <div className="text-3xl">{daysUntilEvent}日</div>
              {/* ▼ ここに名前を追加！ ▼ */}
              <div className="text-sm mt-2 font-bold text-yellow-200">
                {userInfo?.name ? `${userInfo.name} さん` : 'ゲスト さん'}
              </div>
            </div>
            <div className="text-right">
              <div className="text-sm opacity-90 mb-1">累積ポイント</div>
              {/* ▼ ここを本物のポイントデータ（userInfo.points）に変更！ ▼ */}
              <div className="text-2xl">{userInfo?.points?.toLocaleString() || 0} pt</div>
            </div>
          </div>
        </div>
      </div>

      {/* メインコンテンツ */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className="mb-6">
          <h2 className="text-xl mb-4">今日のタスク</h2>
          <div className="bg-white rounded-2xl p-4 shadow-md">
            <div className="flex items-center justify-between mb-3">
              <span className="flex items-center gap-2">
                <span className="text-2xl">🧼</span>
                <span>朝の洗顔</span>
              </span>
              <button
                onClick={() => toggleTask('morning')}
                className={`w-6 h-6 border-2 rounded transition-all ${
                  tasks.morning
                    ? 'bg-cyan-500 border-cyan-500'
                    : 'border-gray-300 bg-white'
                }`}
              >
                {tasks.morning && (
                  <svg
                    className="w-full h-full text-white"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="3"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path d="M5 13l4 4L19 7"></path>
                  </svg>
                )}
              </button>
            </div>
            <div className="flex items-center justify-between mb-3">
              <span className="flex items-center gap-2">
                <span className="text-2xl">💧</span>
                <span>化粧水</span>
              </span>
              <button
                onClick={() => toggleTask('toner')}
                className={`w-6 h-6 border-2 rounded transition-all ${
                  tasks.toner
                    ? 'bg-cyan-500 border-cyan-500'
                    : 'border-gray-300 bg-white'
                }`}
              >
                {tasks.toner && (
                  <svg
                    className="w-full h-full text-white"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="3"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path d="M5 13l4 4L19 7"></path>
                  </svg>
                )}
              </button>
            </div>
            <div className="flex items-center justify-between">
              <span className="flex items-center gap-2">
                <span className="text-2xl">✨</span>
                <span>美容液</span>
              </span>
              <button
                onClick={() => toggleTask('serum')}
                className={`w-6 h-6 border-2 rounded transition-all ${
                  tasks.serum
                    ? 'bg-cyan-500 border-cyan-500'
                    : 'border-gray-300 bg-white'
                }`}
              >
                {tasks.serum && (
                  <svg
                    className="w-full h-full text-white"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="3"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path d="M5 13l4 4L19 7"></path>
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="mb-6">
          <h2 className="text-xl mb-4">クイックアクション</h2>
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => navigate('/mobile/scan')}
              className="bg-gradient-to-br from-cyan-500 to-blue-600 text-white p-6 rounded-2xl shadow-md hover:shadow-lg transition-shadow"
            >
              <QrCode className="mx-auto mb-2" size={32} />
              <div className="text-sm">商品スキャン</div>
            </button>
            <button
              onClick={() => navigate('/mobile/videos')}
              className="bg-gradient-to-br from-purple-500 to-pink-600 text-white p-6 rounded-2xl shadow-md hover:shadow-lg transition-shadow"
            >
              <Video className="mx-auto mb-2" size={32} />
              <div className="text-sm">学習動画</div>
            </button>
          </div>
        </div>

        <div>
          <h2 className="text-xl mb-4">その他</h2>
          <div className="grid grid-cols-2 gap-4">
            <button
              onClick={() => navigate('/mobile/habit-log')}
              className="bg-white border-2 border-cyan-500 text-cyan-600 p-6 rounded-2xl shadow-md hover:shadow-lg transition-shadow"
            >
              <BarChart3 className="mx-auto mb-2" size={32} />
              <div className="text-sm">習慣化ログ</div>
            </button>
            <button
              onClick={() => navigate('/mobile/rewards')}
              className="bg-white border-2 border-purple-500 text-purple-600 p-6 rounded-2xl shadow-md hover:shadow-lg transition-shadow"
            >
              <Gift className="mx-auto mb-2" size={32} />
              <div className="text-sm">特典・ポイント交換</div>
            </button>
          </div>
        </div>
      </div>

      {/* フッターナビゲーション */}
      <div className="bg-white border-t border-gray-200 px-6 py-4">
        <div className="flex justify-around items-center">
          <button className="flex flex-col items-center gap-1 text-cyan-500">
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
          <button
            onClick={() => navigate('/mobile/settings')}
            className="flex flex-col items-center gap-1 text-gray-400"
          >
            <SettingsIcon size={24} />
            <span className="text-xs">設定</span>
          </button>
        </div>
      </div>
    </div>
  );
}
