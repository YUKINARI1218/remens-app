import React, { useState } from 'react';
import DashboardLayout from './DashboardLayout';
import { Bell, Send, Clock, Users, Calendar } from 'lucide-react';

export default function NotificationSettings() {
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');
  const [targetAudience, setTargetAudience] = useState('all');
  const [deliveryType, setDeliveryType] = useState('immediate');
  const [scheduledDate, setScheduledDate] = useState('');
  const [scheduledTime, setScheduledTime] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (deliveryType === 'immediate') {
      alert('プッシュ通知を即時配信しました');
    } else {
      alert(`プッシュ通知を ${scheduledDate} ${scheduledTime} に配信予約しました`);
    }
  };

  return (
    <DashboardLayout 
      title="お知らせ・プッシュ通知配信設定"
      subtitle="ユーザーにプッシュ通知を配信します"
    >
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* 左側：入力エリア */}
          <div className="lg:col-span-2 space-y-6">
            {/* タイトル入力 */}
            <div className="bg-white rounded-lg shadow p-6">
              <label className="block text-sm text-gray-700 mb-2">
                通知タイトル <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="例：新機能リリースのお知らせ"
                required
                maxLength={50}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
              <div className="mt-2 text-xs text-gray-500 text-right">
                {title.length} / 50 文字
              </div>
            </div>

            {/* 本文入力 */}
            <div className="bg-white rounded-lg shadow p-6">
              <label className="block text-sm text-gray-700 mb-2">
                通知本文 <span className="text-red-500">*</span>
              </label>
              <textarea
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="通知の本文を入力してください..."
                required
                rows={6}
                maxLength={200}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 resize-none"
              />
              <div className="mt-2 text-xs text-gray-500 text-right">
                {message.length} / 200 文字
              </div>
            </div>

            {/* 配信対象 */}
            <div className="bg-white rounded-lg shadow p-6">
              <label className="block text-sm text-gray-700 mb-4">
                配信対象 <span className="text-red-500">*</span>
              </label>
              <div className="space-y-3">
                <label className="flex items-start gap-3 p-4 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                  <input
                    type="radio"
                    name="target"
                    value="all"
                    checked={targetAudience === 'all'}
                    onChange={(e) => setTargetAudience(e.target.value)}
                    className="mt-1"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Users size={16} className="text-cyan-600" />
                      <span className="text-sm">全ユーザー</span>
                    </div>
                    <p className="text-xs text-gray-500">
                      登録済みの全ユーザーに配信します
                    </p>
                  </div>
                </label>

                <label className="flex items-start gap-3 p-4 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                  <input
                    type="radio"
                    name="target"
                    value="active"
                    checked={targetAudience === 'active'}
                    onChange={(e) => setTargetAudience(e.target.value)}
                    className="mt-1"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Users size={16} className="text-green-600" />
                      <span className="text-sm">アクティブユーザーのみ</span>
                    </div>
                    <p className="text-xs text-gray-500">
                      過去7日間にアプリを起動したユーザーに配信します
                    </p>
                  </div>
                </label>

                <label className="flex items-start gap-3 p-4 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                  <input
                    type="radio"
                    name="target"
                    value="premium"
                    checked={targetAudience === 'premium'}
                    onChange={(e) => setTargetAudience(e.target.value)}
                    className="mt-1"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Users size={16} className="text-purple-600" />
                      <span className="text-sm">プレミアム会員のみ</span>
                    </div>
                    <p className="text-xs text-gray-500">
                      プレミアム会員として登録済みのユーザーに配信します
                    </p>
                  </div>
                </label>
              </div>
            </div>

            {/* 配信日時設定 */}
            <div className="bg-white rounded-lg shadow p-6">
              <label className="block text-sm text-gray-700 mb-4">
                配信日時 <span className="text-red-500">*</span>
              </label>
              <div className="space-y-4">
                <label className="flex items-start gap-3 p-4 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                  <input
                    type="radio"
                    name="delivery"
                    value="immediate"
                    checked={deliveryType === 'immediate'}
                    onChange={(e) => setDeliveryType(e.target.value)}
                    className="mt-1"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Send size={16} className="text-cyan-600" />
                      <span className="text-sm">即時配信</span>
                    </div>
                    <p className="text-xs text-gray-500">
                      送信ボタンを押すとすぐに配信されます
                    </p>
                  </div>
                </label>

                <label className="flex items-start gap-3 p-4 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                  <input
                    type="radio"
                    name="delivery"
                    value="scheduled"
                    checked={deliveryType === 'scheduled'}
                    onChange={(e) => setDeliveryType(e.target.value)}
                    className="mt-1"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Clock size={16} className="text-orange-600" />
                      <span className="text-sm">予約配信</span>
                    </div>
                    <p className="text-xs text-gray-500 mb-3">
                      指定した日時に自動配信します
                    </p>
                    
                    {deliveryType === 'scheduled' && (
                      <div className="grid grid-cols-2 gap-3 mt-3">
                        <div>
                          <label className="block text-xs text-gray-600 mb-1">配信日</label>
                          <div className="relative">
                            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                            <input
                              type="date"
                              value={scheduledDate}
                              onChange={(e) => setScheduledDate(e.target.value)}
                              required={deliveryType === 'scheduled'}
                              className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-xs text-gray-600 mb-1">配信時刻</label>
                          <div className="relative">
                            <Clock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={16} />
                            <input
                              type="time"
                              value={scheduledTime}
                              onChange={(e) => setScheduledTime(e.target.value)}
                              required={deliveryType === 'scheduled'}
                              className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500"
                            />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </label>
              </div>
            </div>

            {/* 送信ボタン */}
            <div className="flex gap-3">
              <button
                type="submit"
                className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600 transition-colors"
              >
                {deliveryType === 'immediate' ? (
                  <>
                    <Send size={18} />
                    今すぐ配信する
                  </>
                ) : (
                  <>
                    <Clock size={18} />
                    配信を予約する
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => {
                  setTitle('');
                  setMessage('');
                  setTargetAudience('all');
                  setDeliveryType('immediate');
                  setScheduledDate('');
                  setScheduledTime('');
                }}
                className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                クリア
              </button>
            </div>
          </div>

          {/* 右側：プレビューエリア */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow p-6 sticky top-6">
              <div className="flex items-center gap-2 mb-4">
                <Bell size={18} className="text-cyan-600" />
                <h3 className="text-sm">通知プレビュー</h3>
              </div>

              {/* スマホフレーム */}
              <div className="bg-gray-900 rounded-[2.5rem] p-3 mx-auto" style={{ width: '280px' }}>
                <div className="bg-white rounded-[2rem] overflow-hidden" style={{ height: '560px' }}>
                  {/* ステータスバー */}
                  <div className="bg-gray-100 px-6 py-2 flex items-center justify-between">
                    <span className="text-xs">9:41</span>
                    <div className="flex items-center gap-1">
                      <div className="w-4 h-3 border border-gray-400 rounded-sm"></div>
                      <div className="w-3 h-3 border border-gray-400 rounded-full"></div>
                    </div>
                  </div>

                  {/* 通知エリア */}
                  <div className="p-4">
                    <div className="bg-white rounded-xl shadow-lg p-4 border border-gray-200">
                      <div className="flex items-start gap-3 mb-2">
                        <div className="w-8 h-8 bg-cyan-500 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Bell size={16} className="text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="text-xs text-gray-500 mb-1">RE+MENS</div>
                          <div className="text-sm line-clamp-2">
                            {title || 'タイトルがここに表示されます'}
                          </div>
                        </div>
                      </div>
                      <p className="text-xs text-gray-600 line-clamp-3 pl-11">
                        {message || '通知の本文がここに表示されます。実際の通知では最大3行まで表示されます。'}
                      </p>
                      <div className="text-xs text-gray-400 text-right mt-2">
                        たった今
                      </div>
                    </div>

                    {/* プレビュー説明 */}
                    <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                      <p className="text-xs text-gray-600">
                        ※ 実際の通知の表示イメージです。デバイスや設定により表示が異なる場合があります。
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* 配信情報サマリー */}
              <div className="mt-6 p-4 bg-gray-50 rounded-lg space-y-2">
                <h4 className="text-xs text-gray-600 mb-3">配信設定サマリー</h4>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-600">配信対象</span>
                  <span className="text-gray-900">
                    {targetAudience === 'all' && '全ユーザー'}
                    {targetAudience === 'active' && 'アクティブユーザー'}
                    {targetAudience === 'premium' && 'プレミアム会員'}
                  </span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-600">配信方式</span>
                  <span className="text-gray-900">
                    {deliveryType === 'immediate' ? '即時配信' : '予約配信'}
                  </span>
                </div>
                {deliveryType === 'scheduled' && scheduledDate && scheduledTime && (
                  <div className="flex justify-between text-xs">
                    <span className="text-gray-600">配信日時</span>
                    <span className="text-gray-900">
                      {scheduledDate} {scheduledTime}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </form>
    </DashboardLayout>
  );
}
