import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import DashboardLayout from './DashboardLayout';
import { User, Calendar, TrendingUp, Coins, Clock, Edit, Ban, Key, ArrowLeft } from 'lucide-react';

export default function UserDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [showBanConfirm, setShowBanConfirm] = useState(false);

  // ダミーデータ（実際はAPIから取得）
  const userData = {
    id: id || 'user_8521',
    nickname: 'タケシ',
    email: 'takeshi@example.com',
    streak: 12,
    totalPoints: 8450,
    currentPoints: 2340,
    registeredDate: '2024-10-15',
    lastLogin: '2024-12-14 09:23',
    status: 'active',
    totalScans: 145,
    achievements: 8,
  };

  const handleBanAccount = () => {
    setShowBanConfirm(true);
  };

  const confirmBan = () => {
    alert('アカウントを凍結しました');
    setShowBanConfirm(false);
    navigate('/users');
  };

  const handlePasswordReset = () => {
    alert('パスワードリセットメールを送信しました');
  };

  return (
    <DashboardLayout 
      title="ユーザー詳細情報"
      actions={
        <button
          onClick={() => navigate('/users')}
          className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
        >
          <ArrowLeft size={18} />
          一覧に戻る
        </button>
      }
    >
      {/* プロファイルカード */}
      <div className="bg-white rounded-lg shadow mb-6">
        <div className="p-6">
          <div className="flex items-start gap-6">
            {/* アバター */}
            <div className="w-24 h-24 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full flex items-center justify-center text-white text-3xl flex-shrink-0">
              {userData.nickname.charAt(0)}
            </div>

            {/* 基本情報 */}
            <div className="flex-1">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-2xl mb-2">{userData.nickname}</h2>
                  <p className="text-gray-600 mb-1">ユーザーID: {userData.id}</p>
                  <p className="text-sm text-gray-500">{userData.email}</p>
                </div>
                <div>
                  {userData.status === 'active' ? (
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-green-100 text-green-800">
                      利用中
                    </span>
                  ) : (
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm bg-red-100 text-red-800">
                      凍結中
                    </span>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-6 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <Calendar size={16} />
                  <span>登録日: {userData.registeredDate}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={16} />
                  <span>最終ログイン: {userData.lastLogin}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ステータス情報パネル */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
              <TrendingUp className="text-orange-600" size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-600">現在のストリーク</p>
              <p className="text-2xl">🔥 {userData.streak}日</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Coins className="text-yellow-600" size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-600">総獲得ポイント</p>
              <p className="text-2xl">{userData.totalPoints.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
              <Coins className="text-green-600" size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-600">現在のポイント</p>
              <p className="text-2xl">{userData.currentPoints.toLocaleString()}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
              <User className="text-blue-600" size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-600">スキャン回数</p>
              <p className="text-2xl">{userData.totalScans}</p>
            </div>
          </div>
        </div>
      </div>

      {/* 詳細情報 */}
      <div className="bg-white rounded-lg shadow mb-6">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg">アクティビティ履歴</h3>
        </div>
        <div className="p-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <span className="text-gray-700">商品スキャン数</span>
              <span className="text-gray-900">{userData.totalScans}回</span>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <span className="text-gray-700">達成バッジ数</span>
              <span className="text-gray-900">{userData.achievements}個</span>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-gray-100">
              <span className="text-gray-700">累計ログイン日数</span>
              <span className="text-gray-900">58日</span>
            </div>
            <div className="flex items-center justify-between py-3">
              <span className="text-gray-700">友達招待数</span>
              <span className="text-gray-900">3人</span>
            </div>
          </div>
        </div>
      </div>

      {/* 凍結確認モーダル */}
      {showBanConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
            <div className="p-6">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Ban className="text-red-600" size={24} />
              </div>
              <h3 className="text-xl text-center mb-2">アカウントを凍結しますか？</h3>
              <p className="text-gray-600 text-center mb-6">
                ユーザー「{userData.nickname}」のアカウントを凍結します。<br />
                凍結後、このユーザーはログインできなくなります。
              </p>
              <div className="flex gap-3">
                <button
                  onClick={() => setShowBanConfirm(false)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  キャンセル
                </button>
                <button
                  onClick={confirmBan}
                  className="flex-1 px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
                >
                  凍結する
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </DashboardLayout>
  );
}