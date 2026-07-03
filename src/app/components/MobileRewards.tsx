import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Home, Scan, Video, Settings as SettingsIcon, ChevronLeft, Gift, Music, Palette, Book, Sparkles, Trophy, X, AlertCircle, AlertTriangle, CheckCircle } from 'lucide-react';

interface Reward {
  id: number;
  name: string;
  description: string;
  points: number;
  icon: React.ReactNode;
  available: boolean;
}

const rewards: Reward[] = [
  {
    id: 1,
    name: 'プレミアム基礎セット',
    description: 'シグナルセット',
    points: 500,
    icon: <Gift className="text-cyan-500" size={32} />,
    available: false,
  },
  {
    id: 2,
    name: 'キャラクターボイスパック',
    description: 'オリジナルボイス',
    points: 300,
    icon: <Music className="text-purple-500" size={32} />,
    available: false,
  },
  {
    id: 3,
    name: 'カスタムテーマ',
    description: 'UIスキン',
    points: 1000,
    icon: <Palette className="text-pink-500" size={32} />,
    available: true,
  },
  {
    id: 4,
    name: '限定ステッカー',
    description: 'コスメティックパック',
    points: 500,
    icon: <Sparkles className="text-yellow-500" size={32} />,
    available: false,
  },
  {
    id: 5,
    name: 'プロテクニックガイド',
    description: 'デジタルブック',
    points: 1000,
    icon: <Book className="text-green-500" size={32} />,
    available: true,
  },
  {
    id: 6,
    name: '特別バッジ',
    description: 'アチーブメント',
    points: 2000,
    icon: <Trophy className="text-orange-500" size={32} />,
    available: true,
  },
];

export default function MobileRewards() {
  const navigate = useNavigate();
  const [currentPoints, setCurrentPoints] = useState(1200);
  const [selectedReward, setSelectedReward] = useState<Reward | null>(null);
  const [showPointsError, setShowPointsError] = useState(false);
  const [showExchangeSuccess, setShowExchangeSuccess] = useState(false);
  const [exchangedReward, setExchangedReward] = useState<Reward | null>(null);

  // コンポーネントマウント時にポイントを読み込む
  useEffect(() => {
    const points = parseInt(localStorage.getItem('userPoints') || '1200');
    setCurrentPoints(points);
  }, []);

  const handleRewardClick = (reward: Reward) => {
    if (currentPoints >= reward.points) {
      setSelectedReward(reward);
    } else {
      setShowPointsError(true);
    }
  };

  const handleExchange = () => {
    if (selectedReward && currentPoints >= selectedReward.points) {
      // ポイント減算
      const newPoints = currentPoints - selectedReward.points;
      setCurrentPoints(newPoints);
      localStorage.setItem('userPoints', newPoints.toString());

      // 交換完了ダイアログを表示
      setExchangedReward(selectedReward);
      setSelectedReward(null);
      setShowExchangeSuccess(true);
    }
  };

  const handleCancelExchange = () => {
    setSelectedReward(null);
  };

  const handleCloseSuccess = () => {
    setShowExchangeSuccess(false);
    setExchangedReward(null);
  };

  return (
    <div className="flex flex-col h-screen bg-gradient-to-b from-cyan-50 to-white max-w-md mx-auto">
      {/* ヘッダー */}
      <div className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white p-4">
        <div className="flex items-center gap-3 mb-4">
          <button
            onClick={() => navigate('/mobile')}
            className="p-2 hover:bg-white/20 rounded-lg transition-colors"
          >
            <ChevronLeft size={24} />
          </button>
          <h1 className="text-xl">特典・ポイント交換</h1>
        </div>

        {/* ポイント表示 */}
        <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 flex items-center justify-between">
          <div>
            <div className="text-sm opacity-90">RE+MENS Pt</div>
            <div className="text-3xl font-bold">{currentPoints}</div>
          </div>
          <Gift size={48} className="opacity-50" />
        </div>
      </div>

      {/* メインコンテンツ */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className="grid grid-cols-2 gap-4">
          {rewards.map((reward) => (
            <button
              key={reward.id}
              onClick={() => handleRewardClick(reward)}
              disabled={currentPoints < reward.points}
              className={`bg-white rounded-2xl p-4 shadow-md transition-all ${
                currentPoints >= reward.points
                  ? 'hover:shadow-lg'
                  : 'opacity-60'
              }`}
            >
              <div className="flex flex-col items-center text-center">
                <div className="mb-3">{reward.icon}</div>
                <h3 className="text-sm font-medium text-gray-900 mb-1">
                  {reward.name}
                </h3>
                <p className="text-xs text-gray-600 mb-2">
                  {reward.description}
                </p>
                <div
                  className={`text-xs px-3 py-1 rounded-full ${
                    reward.available
                      ? 'bg-cyan-100 text-cyan-600'
                      : 'bg-gray-100 text-gray-600'
                  }`}
                >
                  💎 {reward.points}
                </div>
                {currentPoints >= reward.points && (
                  <div className="mt-2 text-xs text-green-600">
                    ✓ 交換可能
                  </div>
                )}
              </div>
            </button>
          ))}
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
          <button
            onClick={() => navigate('/mobile/settings')}
            className="flex flex-col items-center gap-1 text-gray-400"
          >
            <SettingsIcon size={24} />
            <span className="text-xs">設定</span>
          </button>
        </div>
      </div>

      {/* ポイント不足エラーダイアログ */}
      {showPointsError && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 max-w-md mx-auto">
          <div className="bg-white rounded-3xl p-6 m-6 w-full max-w-sm">
            {/* ヘッダー */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">エラー</h2>
              <div className="bg-red-100 rounded-full p-2">
                <AlertCircle className="text-red-500" size={24} />
              </div>
            </div>

            {/* Dimmed background プレースホルダー */}
            <div className="bg-gray-100 rounded-2xl p-8 mb-6 text-center">
              <p className="text-gray-600 text-sm">Dimmed background for the modal popup</p>
            </div>

            {/* エラー内容 */}
            <div className="mb-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">エラー内容</h3>
              <div className="flex items-center gap-3 bg-yellow-50 border border-yellow-200 rounded-2xl p-4">
                <AlertTriangle className="text-yellow-600 flex-shrink-0" size={24} />
                <p className="text-gray-900 font-medium">ポイントが足りません</p>
              </div>
            </div>

            {/* 閉じるボタン */}
            <button
              onClick={() => setShowPointsError(false)}
              className="w-full py-4 bg-gray-900 text-white rounded-2xl font-medium hover:bg-gray-800 transition-colors"
            >
              閉じる
            </button>
          </div>
        </div>
      )}

      {/* 交換完了ダイアログ */}
      {showExchangeSuccess && exchangedReward && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 max-w-md mx-auto">
          <div className="bg-white rounded-3xl p-6 m-6 w-full max-w-sm">
            {/* ヘッダー */}
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold text-gray-900">交換完了</h2>
              <div className="bg-green-100 rounded-full p-2">
                <CheckCircle className="text-green-500" size={24} />
              </div>
            </div>

            {/* 成功メッセージ */}
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-6 mb-6 text-center">
              <div className="bg-green-500 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="text-white" size={32} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                交換が完了しました！
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                特典の受け取りが完了しました
              </p>
            </div>

            {/* 交換した特典情報 */}
            <div className="bg-gray-50 rounded-2xl p-4 mb-6">
              <div className="flex items-center gap-3 mb-3">
                {exchangedReward.icon}
                <div className="flex-1">
                  <h4 className="font-bold text-gray-900">{exchangedReward.name}</h4>
                  <p className="text-xs text-gray-600">{exchangedReward.description}</p>
                </div>
              </div>
              <div className="border-t border-gray-300 pt-3">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-600">使用ポイント</span>
                  <span className="text-lg font-bold text-red-600">- {exchangedReward.points} pt</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-900">残りポイント</span>
                  <span className="text-xl font-bold text-cyan-600">{currentPoints} pt</span>
                </div>
              </div>
            </div>

            {/* 閉じるボタン */}
            <button
              onClick={handleCloseSuccess}
              className="w-full py-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-2xl font-medium hover:from-green-600 hover:to-emerald-700 transition-colors"
            >
              OK
            </button>
          </div>
        </div>
      )}

      {/* 交換確認ダイアログ */}
      {selectedReward && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 max-w-md mx-auto">
          <div className="bg-white rounded-3xl p-6 m-6 w-full max-w-sm">
            {/* ヘッダー */}
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-gray-900">特典交換確認</h2>
              <button
                onClick={handleCancelExchange}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {/* 特典情報 */}
            <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-6 mb-6 text-center">
              <div className="mb-4">{selectedReward.icon}</div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                {selectedReward.name}
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                {selectedReward.description}
              </p>
              <div className="bg-white rounded-xl px-4 py-2 inline-block">
                <p className="text-2xl font-bold text-cyan-600">
                  {selectedReward.points} pt
                </p>
              </div>
            </div>

            {/* ポイント残高表示 */}
            <div className="bg-gray-50 rounded-2xl p-4 mb-6">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-gray-600">現在のポイント</span>
                <span className="text-lg font-bold text-gray-900">{currentPoints} pt</span>
              </div>
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm text-gray-600">交換ポイント</span>
                <span className="text-lg font-bold text-red-600">- {selectedReward.points} pt</span>
              </div>
              <div className="border-t border-gray-300 pt-2 mt-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-900">交換後</span>
                  <span className="text-xl font-bold text-cyan-600">
                    {currentPoints - selectedReward.points} pt
                  </span>
                </div>
              </div>
            </div>

            {/* 確認メッセージ */}
            <p className="text-sm text-gray-700 text-center mb-6">
              この特典と交換してもよろしいですか？
            </p>

            {/* ボタン */}
            <div className="flex gap-3">
              <button
                onClick={handleCancelExchange}
                className="flex-1 py-3 px-4 bg-white border-2 border-gray-900 text-gray-900 rounded-2xl font-medium hover:bg-gray-50 transition-colors"
              >
                キャンセル
              </button>
              <button
                onClick={handleExchange}
                className="flex-1 py-3 px-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-2xl font-medium hover:from-cyan-600 hover:to-blue-700 transition-colors"
              >
                交換する
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
