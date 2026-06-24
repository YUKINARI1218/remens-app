import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from './DashboardLayout';
import { Plus, Edit, Trash2, Gift, Image as ImageIcon, Music, Package, Search, Calendar, FileText } from 'lucide-react';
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

export default function RewardManagement() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'rewards' | 'history'>('rewards');
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedRewardId, setSelectedRewardId] = useState<string | null>(null);
  const [filterType, setFilterType] = useState('all');
  
  // 交換履歴用のstate
  const [searchUserId, setSearchUserId] = useState('');
  const [startDate, setStartDate] = useState('2024-12-01');
  const [endDate, setEndDate] = useState('2024-12-14');
  const [statusFilter, setStatusFilter] = useState('all');

  // ダミーの特典データ
  const rewards = [
    {
      id: 'RWD-0001',
      name: '限定ボイスA「おはよう」',
      image: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=400&h=400&fit=crop',
      points: 500,
      type: 'digital',
      category: 'voice',
      stock: '無制限',
    },
    {
      id: 'RWD-0002',
      name: 'オリジナル壁紙セットVol.1',
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=400&fit=crop',
      points: 300,
      type: 'digital',
      category: 'wallpaper',
      stock: '無制限',
    },
    {
      id: 'RWD-0003',
      name: 'RE+MENSオリジナルタオル',
      image: 'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=400&h=400&fit=crop',
      points: 1200,
      type: 'physical',
      category: 'goods',
      stock: '45個',
    },
    {
      id: 'RWD-0004',
      name: '限定ボイスB「頑張って」',
      image: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=400&h=400&fit=crop',
      points: 500,
      type: 'digital',
      category: 'voice',
      stock: '無制限',
    },
    {
      id: 'RWD-0005',
      name: 'プレミアムステッカーセット',
      image: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=400&h=400&fit=crop',
      points: 800,
      type: 'physical',
      category: 'goods',
      stock: '120個',
    },
    {
      id: 'RWD-0006',
      name: '限定壁紙「夏バージョン」',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
      points: 200,
      type: 'digital',
      category: 'wallpaper',
      stock: '無制限',
    },
    {
      id: 'RWD-0007',
      name: '限定ボイスC「おやすみ」',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop',
      points: 500,
      type: 'digital',
      category: 'voice',
      stock: '無制限',
    },
    {
      id: 'RWD-0008',
      name: 'オリジナルトートバッグ',
      image: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?w=400&h=400&fit=crop',
      points: 1500,
      type: 'physical',
      category: 'goods',
      stock: '30個',
    },
  ];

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

  const filteredRewards = rewards.filter(reward => {
    if (filterType === 'all') return true;
    return reward.type === filterType;
  });

  const filteredTransactions = transactions.filter(transaction => {
    const matchesUserId = searchUserId === '' || 
      transaction.userId.toLowerCase().includes(searchUserId.toLowerCase()) ||
      transaction.userName.toLowerCase().includes(searchUserId.toLowerCase());
    
    const matchesStatus = statusFilter === 'all' || transaction.status === statusFilter;

    return matchesUserId && matchesStatus;
  });

  const handleDelete = (id: string) => {
    setSelectedRewardId(id);
    setIsDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    alert(`特典 ${selectedRewardId} を削除しました`);
    setIsDeleteDialogOpen(false);
    setSelectedRewardId(null);
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'voice':
        return <Music size={16} className="text-purple-600" />;
      case 'wallpaper':
        return <ImageIcon size={16} className="text-blue-600" />;
      case 'goods':
        return <Package size={16} className="text-green-600" />;
      default:
        return <Gift size={16} className="text-gray-600" />;
    }
  };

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
      title="特典管理"
      actions={
        activeTab === 'rewards' ? (
          <button 
            onClick={() => navigate('/rewards/new')}
            className="flex items-center gap-2 px-4 py-2 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600"
          >
            <Plus size={18} />
            新規特典を追加
          </button>
        ) : undefined
      }
    >
      {/* タブナビゲーション */}
      <div className="mb-6 border-b border-gray-200">
        <div className="flex gap-8">
          <button
            onClick={() => setActiveTab('rewards')}
            className={`pb-4 px-2 border-b-2 transition-colors ${
              activeTab === 'rewards'
                ? 'border-cyan-500 text-cyan-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            <span className="flex items-center gap-2">
              <Gift size={18} />
              特典アイテム一覧
            </span>
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`pb-4 px-2 border-b-2 transition-colors ${
              activeTab === 'history'
                ? 'border-cyan-500 text-cyan-600'
                : 'border-transparent text-gray-600 hover:text-gray-900'
            }`}
          >
            <span className="flex items-center gap-2">
              <FileText size={18} />
              ポイント交換履歴
            </span>
          </button>
        </div>
      </div>

      {/* 特典一覧タブ */}
      {activeTab === 'rewards' && (
        <>
          {/* フィルターエリア */}
          <div className="mb-6 flex gap-3">
            <button
              onClick={() => setFilterType('all')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                filterType === 'all'
                  ? 'bg-cyan-500 text-white'
                  : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
              }`}
            >
              すべて ({rewards.length})
            </button>
            <button
              onClick={() => setFilterType('digital')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                filterType === 'digital'
                  ? 'bg-cyan-500 text-white'
                  : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
              }`}
            >
              デジタル ({rewards.filter(r => r.type === 'digital').length})
            </button>
            <button
              onClick={() => setFilterType('physical')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                filterType === 'physical'
                  ? 'bg-cyan-500 text-white'
                  : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
              }`}
            >
              リアル商品 ({rewards.filter(r => r.type === 'physical').length})
            </button>
          </div>

          {/* グリッドレイアウト */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredRewards.map((reward) => (
              <div key={reward.id} className="bg-white rounded-lg shadow overflow-hidden hover:shadow-lg transition-shadow">
                {/* 特典画像 */}
                <div className="relative aspect-square bg-gray-100">
                  <img 
                    src={reward.image} 
                    alt={reward.name}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-2 right-2">
                    {reward.type === 'digital' ? (
                      <span className="inline-flex items-center px-2 py-1 rounded text-xs bg-blue-500 text-white">
                        デジタル
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2 py-1 rounded text-xs bg-orange-500 text-white">
                        リアル
                      </span>
                    )}
                  </div>
                </div>

                {/* 特典情報 */}
                <div className="p-4">
                  <div className="flex items-start gap-2 mb-2">
                    {getCategoryIcon(reward.category)}
                    <h3 className="text-sm flex-1 line-clamp-2">{reward.name}</h3>
                  </div>

                  <div className="mb-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs text-gray-600">必要ポイント</span>
                      <span className="text-lg text-cyan-600">{reward.points.toLocaleString()} pt</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-gray-600">在庫</span>
                      <span className="text-sm text-gray-900">{reward.stock}</span>
                    </div>
                  </div>

                  {/* アクションボタン */}
                  <div className="flex gap-2 pt-3 border-t border-gray-100">
                    <button 
                      onClick={() => navigate(`/rewards/${reward.id}/edit`)}
                      className="flex-1 flex items-center justify-center gap-1 px-3 py-2 text-cyan-600 hover:bg-cyan-50 rounded-lg transition-colors"
                    >
                      <Edit size={16} />
                      <span className="text-sm">編集</span>
                    </button>
                    <button 
                      onClick={() => handleDelete(reward.id)}
                      className="flex-1 flex items-center justify-center gap-1 px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 size={16} />
                      <span className="text-sm">削除</span>
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* 統計情報 */}
          <div className="mt-6 p-4 bg-white rounded-lg shadow">
            <div className="flex items-center justify-between">
              <div className="text-sm text-gray-600">
                全 {rewards.length} 件中 {filteredRewards.length} 件を表示
              </div>
              <div className="flex gap-6 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                  <span className="text-gray-600">デジタル: {rewards.filter(r => r.type === 'digital').length}件</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-orange-500"></div>
                  <span className="text-gray-600">リアル: {rewards.filter(r => r.type === 'physical').length}件</span>
                </div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* 交換履歴タブ */}
      {activeTab === 'history' && (
        <>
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
        </>
      )}

      {/* 削除確認モーダル */}
      {isDeleteDialogOpen && (
        <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>特典を削除しますか？</AlertDialogTitle>
              <AlertDialogDescription>
                特典ID「{selectedRewardId}」を削除します。<br />
                この操作は取り消せません。
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>キャンセル</AlertDialogCancel>
              <AlertDialogAction 
                onClick={confirmDelete}
                className="bg-red-500 hover:bg-red-600"
              >
                削除する
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      )}
    </DashboardLayout>
  );
}