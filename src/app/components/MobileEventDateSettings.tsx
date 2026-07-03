import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Home, Scan, Video, Settings as SettingsIcon, Calendar as CalendarIcon } from 'lucide-react';

export default function MobileEventDateSettings() {
  const navigate = useNavigate();
  const [eventDate, setEventDate] = useState('');
  const [eventName, setEventName] = useState('');
  const [daysUntil, setDaysUntil] = useState(0);

  useEffect(() => {
    // LocalStorageからイベント情報を読み込む
    const savedDate = localStorage.getItem('eventDate') || '';
    const savedName = localStorage.getItem('eventName') || '大切なイベント';

    setEventDate(savedDate);
    setEventName(savedName);

    if (savedDate) {
      calculateDaysUntil(savedDate);
    }
  }, []);

  const calculateDaysUntil = (date: string) => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const event = new Date(date);
    event.setHours(0, 0, 0, 0);

    const diffTime = event.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    setDaysUntil(diffDays);
  };

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newDate = e.target.value;
    setEventDate(newDate);
    calculateDaysUntil(newDate);
  };

  const handleSave = () => {
    if (!eventDate) {
      alert('イベント日を設定してください');
      return;
    }

    localStorage.setItem('eventDate', eventDate);
    localStorage.setItem('eventName', eventName);

    alert('イベント日を保存しました');
    navigate('/mobile/settings');
  };

  const handleClear = () => {
    if (confirm('イベント日をクリアしますか？')) {
      setEventDate('');
      setEventName('大切なイベント');
      setDaysUntil(0);
      localStorage.removeItem('eventDate');
      localStorage.removeItem('eventName');
    }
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
        <h1 className="text-xl">イベント日設定</h1>
      </div>

      {/* メインコンテンツ */}
      <div className="flex-1 overflow-y-auto p-6">
        {/* カウントダウン表示 */}
        {eventDate && (
          <div className="bg-gradient-to-br from-cyan-500 to-blue-600 rounded-2xl p-6 mb-6 text-white text-center">
            <CalendarIcon className="mx-auto mb-3" size={48} />
            <h2 className="text-lg mb-2">{eventName}</h2>
            <div className="text-5xl font-bold mb-2">
              {daysUntil > 0 ? daysUntil : daysUntil === 0 ? '今日' : '終了'}
            </div>
            {daysUntil > 0 && <p className="text-sm opacity-90">日後</p>}
          </div>
        )}

        {/* フォーム */}
        <div className="bg-white rounded-2xl shadow-md p-6 mb-4">
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              イベント名
            </label>
            <input
              type="text"
              value={eventName}
              onChange={(e) => setEventName(e.target.value)}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
              placeholder="例: 大切なデート"
            />
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              イベント日
            </label>
            <input
              type="date"
              value={eventDate}
              onChange={handleDateChange}
              className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
            />
          </div>

          {eventDate && (
            <div className="bg-cyan-50 border border-cyan-200 rounded-xl p-4">
              <p className="text-sm text-cyan-800">
                📅 設定日: {new Date(eventDate).toLocaleDateString('ja-JP', {
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric',
                  weekday: 'long'
                })}
              </p>
            </div>
          )}
        </div>

        {/* 説明 */}
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 mb-6">
          <p className="text-sm text-blue-800 mb-2">
            💡 イベント日までの日数がホーム画面に表示されます
          </p>
          <p className="text-xs text-blue-700">
            大切なデートや記念日までの日数をカウントダウンして、美容習慣のモチベーションを高めましょう！
          </p>
        </div>

        {/* ボタン */}
        <div className="space-y-3">
          <button
            onClick={handleSave}
            className="w-full bg-gradient-to-r from-cyan-500 to-blue-600 text-white py-4 rounded-2xl font-medium hover:from-cyan-600 hover:to-blue-700 transition-colors"
          >
            保存する
          </button>

          {eventDate && (
            <button
              onClick={handleClear}
              className="w-full bg-white border-2 border-gray-300 text-gray-700 py-3 rounded-2xl font-medium hover:bg-gray-50 transition-colors"
            >
              クリア
            </button>
          )}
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
