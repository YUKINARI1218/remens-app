import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, Scan, Video, Settings as SettingsIcon, ChevronLeft, Check, BarChart2, ClipboardList } from 'lucide-react';

export default function MobileHabitLog() {
  const navigate = useNavigate();

  // 7つのタスクのチェック状態（初期状態）
  const [tasks, setTasks] = useState({
    morningWash: false,
    toner: false,
    serum: false,
    lotion: false,
    sunscreen: false,
    nightWash: false,
    nightCream: false,
  });

  // タスクの定義リスト（表示用）
  const taskDefinitions = [
    { id: 'morningWash', label: '朝の洗顔', icon: '🧼' },
    { id: 'toner', label: '化粧水', icon: '💧' },
    { id: 'serum', label: '美容液', icon: '✨' },
    { id: 'lotion', label: '乳液', icon: '🧴' },
    { id: 'sunscreen', label: '日焼け止め', icon: '☀️' },
    { id: 'nightWash', label: '夜の洗顔', icon: '🌙' },
    { id: 'nightCream', label: 'ナイトクリーム', icon: '🧊' },
  ];

  // --- 計算ロジック ---
  
  // 1. 完了したタスクの数を数える
  const completedCount = Object.values(tasks).filter(Boolean).length;
  const totalTasks = 7;

  // 2. パーセンテージを計算（小数点以下切り捨て）
  const progressPercentage = Math.floor((completedCount / totalTasks) * 100);

  // 3. 1つでも完了しているか？（ストリーク判定＆今日の週間分析に✓をつける用）
  const isTodayActive = completedCount > 0;

  // 4. 獲得予定のポイント（今回は1タスク = 1ポイント）
  const earnedPoints = completedCount * 1;

  // 週間分析のダミーデータ（過去6日分＋今日）
  const weeklyData = [
    { day: 'S', active: true },
    { day: 'S', active: true },
    { day: 'M', active: true },
    { day: 'T', active: true },
    { day: 'W', active: true },
    { day: 'T', active: false },
    { day: 'F', active: isTodayActive }, // 今日（F）は isTodayActive と連動！
  ];

  // タスクのチェックボックスを切り替える関数
  const toggleTask = (taskId: keyof typeof tasks) => {
    setTasks(prev => ({
      ...prev,
      [taskId]: !prev[taskId]
    }));
  };

  return (
    <div className="flex flex-col h-screen bg-slate-50 max-w-md mx-auto">
      {/* ヘッダー */}
      <div className="bg-gradient-to-r from-cyan-400 to-blue-500 text-white p-4 flex items-center shadow-md">
        <button onClick={() => navigate('/mobile')} className="p-2 hover:bg-white/20 rounded-full transition-colors">
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-xl font-bold ml-2">習慣化ログ</h1>
      </div>

      {/* メインコンテンツ */}
      <div className="flex-1 overflow-y-auto p-5">
        
        {/* 週間分析 セクション */}
        <div className="mb-8">
          <h2 className="flex items-center text-lg font-bold text-cyan-700 mb-4 gap-2">
            <BarChart2 className="text-cyan-500" size={20} />
            週間分析
          </h2>
          <div className="bg-white rounded-2xl p-5 shadow-sm flex justify-between items-center">
            {weeklyData.map((d, i) => (
              <div key={i} className="flex flex-col items-center gap-2">
                <div 
                  className={`w-10 h-10 rounded-xl flex items-center justify-center transition-colors ${
                    d.active ? 'bg-cyan-400 text-white shadow-sm' : 'bg-slate-100 text-transparent'
                  }`}
                >
                  <Check size={24} strokeWidth={3} />
                </div>
                <span className="text-xs font-medium text-slate-500">{d.day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 今日のステータス セクション */}
        <div className="bg-gradient-to-br from-cyan-400 to-blue-500 rounded-3xl p-6 text-white shadow-md mb-8 relative overflow-hidden">
          {/* 背景の装飾用サークル */}
          <div className="absolute -right-10 -top-10 w-32 h-32 bg-white opacity-10 rounded-full blur-2xl"></div>
          
          <h2 className="text-lg font-bold mb-2 relative z-10">今日のステータス</h2>
          <p className="text-sm opacity-90 mb-5 relative z-10">{completedCount}/{totalTasks} プロトコル完了</p>
          
          <div className="flex items-center gap-4 relative z-10">
            <div className="flex-1 bg-white/30 rounded-full h-3">
              <div 
                className="bg-white rounded-full h-3 transition-all duration-500 ease-out" 
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
            <span className="text-4xl font-bold w-20 text-right">{progressPercentage}%</span>
          </div>

          {/* 獲得予定ポイントの表示 */}
          <div className="mt-4 text-right text-xs opacity-80 font-medium">
            本日の獲得予定: <span className="text-yellow-300 font-bold text-sm">+{earnedPoints} pt</span>
          </div>
        </div>

        {/* 今日のタスク セクション */}
        <div className="mb-6">
          <h2 className="flex items-center text-lg font-bold text-slate-800 mb-4 gap-2">
            <ClipboardList className="text-slate-400" size={20} />
            今日のタスク
          </h2>
          <div className="bg-white rounded-3xl p-2 shadow-sm">
            {taskDefinitions.map((task, index) => {
              const isChecked = tasks[task.id as keyof typeof tasks];
              return (
                <div 
                  key={task.id} 
                  className={`flex items-center justify-between p-4 ${index !== taskDefinitions.length - 1 ? 'border-b border-slate-50' : ''}`}
                >
                  <div className="flex items-center gap-4">
                    <div className="text-2xl">{task.icon}</div>
                    <span className={`text-base font-medium transition-colors ${isChecked ? 'text-slate-400 line-through' : 'text-slate-700'}`}>
                      {task.label}
                    </span>
                  </div>
                  
                  <button
                    onClick={() => toggleTask(task.id as keyof typeof tasks)}
                    className={`w-8 h-8 rounded-lg flex items-center justify-center transition-all ${
                      isChecked 
                        ? 'bg-cyan-400 shadow-inner' 
                        : 'bg-slate-100 hover:bg-slate-200'
                    }`}
                  >
                    {isChecked && <Check size={20} className="text-white" strokeWidth={3} />}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* フッターナビゲーション */}
      <div className="bg-white border-t border-gray-200 px-6 py-4">
        <div className="flex justify-around items-center">
          <button
            onClick={() => navigate('/mobile')}
            className="flex flex-col items-center gap-1 text-gray-400 hover:text-cyan-500 transition-colors"
          >
            <Home size={24} />
            <span className="text-xs">ホーム</span>
          </button>
          <button
            onClick={() => navigate('/mobile/scan')}
            className="flex flex-col items-center gap-1 text-gray-400 hover:text-cyan-500 transition-colors"
          >
            <Scan size={24} />
            <span className="text-xs">スキャン</span>
          </button>
          <button
            onClick={() => navigate('/mobile/videos')}
            className="flex flex-col items-center gap-1 text-gray-400 hover:text-cyan-500 transition-colors"
          >
            <Video size={24} />
            <span className="text-xs">動画</span>
          </button>
          <button
            onClick={() => navigate('/mobile/settings')}
            className="flex flex-col items-center gap-1 text-gray-400 hover:text-cyan-500 transition-colors"
          >
            <SettingsIcon size={24} />
            <span className="text-xs">設定</span>
          </button>
        </div>
      </div>
    </div>
  );
}