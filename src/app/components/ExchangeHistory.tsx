import React, { useState } from 'react';
import DashboardLayout from './DashboardLayout';
import { Search, Calendar, Download, FileText } from 'lucide-react';

export default function ExchangeHistory() {
  const [searchUserId, setSearchUserId] = useState('');
  const [startDate, setStartDate] = useState('2024-12-01');
  const [endDate, setEndDate] = useState('2024-12-14');
  const [statusFilter, setStatusFilter] = useState('all');

  // ダミーのトランザクションデータ
  const transactions = [
    {
      id: 'TXN-0001',
      datetime: '2024-12-14 10:23:15',
      userId: 'user_8521',
      userName: 'タケシ',
      rewardName: '限定ボイスA「おはよう」',
      points: 500,
      status: 'completed',
    },
    {
      id: 'TXN-0002',
      datetime: '2024-12-14 09:15:42',
      userId: 'user_7234',
      userName: 'ユウキ',
      rewardName: 'RE+MENSオリジナルタオル',
      points: 1200,
      status: 'shipping',
    },
    {
      id: 'TXN-0003',
      datetime: '2024-12-13 18:30:28',
      userId: 'user_9812',
      userName: 'ケンジ',
      rewardName: 'オリジナル壁紙セットVol.1',
      points: 300,
      status: 'completed',
    },
    {
      id: 'TXN-0004',
      datetime: '2024-12-13 16:45:33',
      userId: 'user_3421',
      userName: 'ヒロシ',
      rewardName: 'プレミアムステッカーセット',
      points: 800,
      status: 'shipping',
    },
    {
      id: 'TXN-0005',
      datetime: '2024-12-13 14:20:10',
      userId: 'user_5678',
      userName: 'マサキ',
      rewardName: '限定ボイスB「頑張って」',
      points: 500,
      status: 'error',
    },
    {
      id: 'TXN-0006',
      datetime: '2024-12-12 21:05:47',
      userId: 'user_8521',
      userName: 'タケシ',
      rewardName: '限定壁紙「夏バージョン」',
      points: 200,
      status: 'completed',
    },
    {
      id: 'TXN-0007',
      datetime: '2024-12-12 15:42:19',
      userId: 'user_2345',
      userName: 'リョウ',
      rewardName: 'オリジナルトートバッグ',
      points: 1500,
      status: 'shipping',
    },
    {
      id: 'TXN-0008',
      datetime: '2024-12-11 19:12:55',
      userId: 'user_6789',
      userName: 'ダイスケ',
      rewardName: '限定ボイスC「おやすみ」',
      points: 500,
      status: 'completed',
    },
    {
      id: 'TXN-0009',
      datetime: '2024-12-11 13:28:03',
      userId: 'user_4567',
      userName: 'シンヤ',
      rewardName: 'RE+MENSオリジナルタオル',
      points: 1200,
      status: 'shipping',
    },
    {
      id: 'TXN-0010',
      datetime: '2024-12-10 11:50:22',
      userId: 'user_1234',
      userName: 'トモヤ',
      rewardName: 'オリジナル壁紙セットVol.1',
      points: 300,
      status: 'completed',
    },
  ];

  const filteredTransactions = transactions.filter(transaction => {
    const matchesUserId = searchUserId === '' || 
      transaction.userId.toLowerCase().includes(searchUserId.toLowerCase()) ||
      transaction.userName.toLowerCase().includes(searchUserId.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || transaction.status === statusFilter;

    return matchesUserId && matchesStatus;
  });

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs bg-green-100 text-green-800">
            完了
          </span>
        );
      case 'shipping':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs bg-blue-100 text-blue-800">
            発送待ち
          </span>
        );
      case 'error':
        return (
          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs bg-red-100 text-red-800">
            エラー
          </span>
        );
      default:
        return null;
    }
  };

  const handleExport = () => {
    alert('CSVファイルをエクスポートしました');
  };

  return (
    <DashboardLayout 
      title="ポイント交換履歴ログ"
      actions={
        <button 
          onClick={handleExport}
          className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
        >
          <Download size={18} />
          CSVエクスポート
        </button>
      }
    >
      {/* フィルターエリア */}
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {/* ユーザーID検索 */}
          <div>
            <label className="block text-sm text-gray-700 mb-2">
              ユーザーID検索
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                value={searchUserId}
                onChange={(e) => setSearchUserId(e.target.value)}
                placeholder="ユーザーID or 名前"
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>
          </div>

          {/* 期間開始日 */}
          <div>
            <label className="block text-sm text-gray-700 mb-2">
              期間開始日
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>
          </div>

          {/* 期間終了日 */}
          <div>
            <label className="block text-sm text-gray-700 mb-2">
              期間終了日
            </label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>
          </div>

          {/* ステータスフィルター */}
          <div>
            <label className="block text-sm text-gray-700 mb-2">
              ステータス
            </label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
            >
              <option value="all">すべて</option>
              <option value="completed">完了</option>
              <option value="shipping">発送待ち</option>
              <option value="error">エラー</option>
            </select>
          </div>
        </div>
      </div>

      {/* 統計サマリー */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-sm text-gray-600 mb-1">総取引数</div>
          <div className="text-2xl text-gray-900">{transactions.length}件</div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-sm text-gray-600 mb-1">完了</div>
          <div className="text-2xl text-green-600">
            {transactions.filter(t => t.status === 'completed').length}件
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-sm text-gray-600 mb-1">発送待ち</div>
          <div className="text-2xl text-blue-600">
            {transactions.filter(t => t.status === 'shipping').length}件
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-sm text-gray-600 mb-1">エラー</div>
          <div className="text-2xl text-red-600">
            {transactions.filter(t => t.status === 'error').length}件
          </div>
        </div>
      </div>

      {/* データテーブル */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">取引ID</th>
              <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">交換日時</th>
              <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">申請ユーザー</th>
              <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">交換した特典名</th>
              <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">消費ポイント</th>
              <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">ステータス</th>
              <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">操作</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredTransactions.map((transaction) => (
              <tr key={transaction.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                  {transaction.id}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {transaction.datetime}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{transaction.userName}</div>
                  <div className="text-xs text-gray-500">{transaction.userId}</div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-gray-900 max-w-xs">{transaction.rewardName}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {transaction.points.toLocaleString()} pt
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {getStatusBadge(transaction.status)}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <button className="text-cyan-600 hover:text-cyan-800 flex items-center gap-1">
                    <FileText size={16} />
                    詳細
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ページング情報 */}
      <div className="mt-6 flex items-center justify-between">
        <div className="text-sm text-gray-600">
          全 {transactions.length} 件中 {filteredTransactions.length} 件を表示
        </div>
        <div className="flex gap-2">
          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
            前へ
          </button>
          <button className="px-4 py-2 bg-cyan-500 text-white rounded-lg">
            1
          </button>
          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
            2
          </button>
          <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50">
            次へ
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}
