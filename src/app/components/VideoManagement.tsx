import React, { useState } from 'react';
import DashboardLayout from './DashboardLayout';
import { Video, Upload, Search, Edit, Trash2, Play } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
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

export default function VideoManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [selectedVideoId, setSelectedVideoId] = useState<string | null>(null);
  const navigate = useNavigate();

  // ダミーの動画データ
  const videos = [
    {
      id: 'VID-0001',
      title: 'スカルプケアの基礎 - 正しい頭皮マッサージ方法',
      thumbnail: 'https://images.unsplash.com/photo-1512484776495-a09d92e87c3b?w=400&h=225&fit=crop',
      unlockProduct: 'PRD-0001',
      category: 'basic',
      status: 'published',
      duration: '5:42',
    },
    {
      id: 'VID-0002',
      title: '整髪料の選び方とスタイリングテクニック',
      thumbnail: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400&h=225&fit=crop',
      unlockProduct: 'PRD-0004',
      category: 'advanced',
      status: 'published',
      duration: '8:15',
    },
    {
      id: 'VID-0003',
      title: '朝のルーティン - 効率的なグルーミング術',
      thumbnail: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=225&fit=crop',
      unlockProduct: 'PRD-0005',
      category: 'basic',
      status: 'published',
      duration: '6:30',
    },
    {
      id: 'VID-0004',
      title: 'ヘアセットの応用テクニック',
      thumbnail: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=225&fit=crop',
      unlockProduct: 'PRD-0002',
      category: 'advanced',
      status: 'draft',
      duration: '10:22',
    },
    {
      id: 'VID-0005',
      title: 'スキンケアの基本ステップ',
      thumbnail: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=225&fit=crop',
      unlockProduct: 'PRD-0007',
      category: 'basic',
      status: 'published',
      duration: '7:18',
    },
    {
      id: 'VID-0006',
      title: 'シャンプーの正しい使い方とコツ',
      thumbnail: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400&h=225&fit=crop',
      unlockProduct: 'PRD-0001',
      category: 'basic',
      status: 'draft',
      duration: '4:55',
    },
  ];

  const filteredVideos = videos.filter(video => {
    const matchesSearch = 
      video.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      video.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      video.unlockProduct.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesCategory = categoryFilter === 'all' || video.category === categoryFilter;
    
    return matchesSearch && matchesCategory;
  });

  const handleDelete = (id: string) => {
    setSelectedVideoId(id);
    setIsDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    alert(`動画 ${selectedVideoId} を削除しました`);
    setIsDeleteDialogOpen(false);
    setSelectedVideoId(null);
  };

  return (
    <DashboardLayout 
      title="学習動画コンテンツ一覧"
      actions={
        <button 
          onClick={() => navigate('/videos/new')}
          className="flex items-center gap-2 px-4 py-2 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600"
        >
          <Upload size={18} />
          新規動画アップロード
        </button>
      }
    >
      {/* フィルターエリア */}
      <div className="mb-6 flex gap-4 items-center">
        {/* 検索バー */}
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
          <input
            type="text"
            placeholder="動画ID、タイトル、商品IDで検索..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
          />
        </div>

        {/* カテゴリフィルター */}
        <div className="flex items-center gap-2">
          <label className="text-sm text-gray-700">カテゴリ:</label>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
          >
            <option value="all">すべて</option>
            <option value="basic">基礎編</option>
            <option value="advanced">応用編</option>
          </select>
        </div>
      </div>

      {/* データテーブル */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">サムネイル</th>
              <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">動画タイトル</th>
              <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">動画ID</th>
              <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">カテゴリ</th>
              <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">ロック解除条件</th>
              <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">公開ステータス</th>
              <th className="px-6 py-3 text-left text-xs text-gray-500 uppercase tracking-wider">操作</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredVideos.map((video) => (
              <tr key={video.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="relative w-32 h-18 rounded-lg overflow-hidden bg-gray-100 group">
                    <img 
                      src={video.thumbnail} 
                      alt={video.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      <Play className="text-white" size={24} />
                    </div>
                    <div className="absolute bottom-1 right-1 bg-black bg-opacity-75 text-white text-xs px-1.5 py-0.5 rounded">
                      {video.duration}
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-sm text-gray-900 max-w-xs">{video.title}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {video.id}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                  {video.category === 'basic' ? '基礎編' : '応用編'}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded text-xs bg-blue-100 text-blue-800">
                    {video.unlockProduct}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  {video.status === 'published' ? (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs bg-green-100 text-green-800">
                      公開中
                    </span>
                  ) : (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs bg-gray-100 text-gray-800">
                      非公開
                    </span>
                  )}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm">
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => navigate(`/videos/${video.id}/edit`)}
                      className="p-2 text-cyan-600 hover:bg-cyan-50 rounded-lg transition-colors"
                      title="編集"
                    >
                      <Edit size={18} />
                    </button>
                    <button 
                      onClick={() => handleDelete(video.id)}
                      className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      title="削除"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 統計情報 */}
      <div className="mt-6 flex items-center justify-between">
        <div className="text-sm text-gray-600">
          全 {videos.length} 件中 {filteredVideos.length} 件を表示（公開中: {videos.filter(v => v.status === 'published').length}件、非公開: {videos.filter(v => v.status === 'draft').length}件）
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

      {/* 削除確認ダイアログ */}
      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>動画削除の確認</AlertDialogTitle>
            <AlertDialogDescription>
              本当にこの動画を削除しますか？
              {selectedVideoId && (
                <div className="mt-2 text-sm">
                  <div>動画ID: <span className="font-semibold">{selectedVideoId}</span></div>
                  <div className="text-gray-600">この操作は取り消せません。</div>
                </div>
              )}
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
    </DashboardLayout>
  );
}