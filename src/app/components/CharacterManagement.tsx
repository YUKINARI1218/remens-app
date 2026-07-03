import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from './DashboardLayout';
import { Plus, Edit, Search } from 'lucide-react';

export default function CharacterManagement() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // ダミーのキャラクターデータ
  const characters = [
    {
      id: 'CHAR-0001',
      name: '山田 優斗',
      nameKana: 'やまだ ゆうと',
      cv: '中村悠一',
      thumbnail: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop',
      description: 'クールで落ち着いた性格のエリートビジネスマン',
      releaseDate: '2024-04-01',
      status: 'active',
    },
    {
      id: 'CHAR-0002',
      name: '佐藤 健',
      nameKana: 'さとう けん',
      cv: '梶裕貴',
      thumbnail: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=300&h=400&fit=crop',
      description: '明るく前向きな青年。スポーツが得意',
      releaseDate: '2024-04-01',
      status: 'active',
    },
    {
      id: 'CHAR-0003',
      name: '鈴木 翔太',
      nameKana: 'すずき しょうた',
      cv: '神谷浩史',
      thumbnail: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=300&h=400&fit=crop',
      description: '知的で紳士的な医師。優しさと厳しさを併せ持つ',
      releaseDate: '2024-05-15',
      status: 'active',
    },
    {
      id: 'CHAR-0004',
      name: '田中 陸',
      nameKana: 'たなか りく',
      cv: '小野大輔',
      thumbnail: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&h=400&fit=crop',
      description: 'ミステリアスな芸術家。感受性が豊か',
      releaseDate: '2024-06-20',
      status: 'active',
    },
    {
      id: 'CHAR-0005',
      name: '高橋 颯',
      nameKana: 'たかはし そう',
      cv: '宮野真守',
      thumbnail: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=300&h=400&fit=crop',
      description: '人気アイドル。笑顔が魅力的な天真爛漫な性格',
      releaseDate: '2024-08-10',
      status: 'preparing',
    },
    {
      id: 'CHAR-0006',
      name: '伊藤 渉',
      nameKana: 'いとう わたる',
      cv: '櫻井孝宏',
      thumbnail: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=300&h=400&fit=crop',
      description: '一流シェフ。料理への情熱と探究心を持つ',
      releaseDate: '2024-09-01',
      status: 'preparing',
    },
  ];

  const filteredCharacters = characters.filter(character => {
    const matchesSearch = 
      character.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      character.nameKana.includes(searchTerm) ||
      character.cv.includes(searchTerm);
    
    const matchesStatus = statusFilter === 'all' || character.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  // ページネーション計算
  const totalPages = Math.ceil(filteredCharacters.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentCharacters = filteredCharacters.slice(startIndex, endIndex);

  // ページ変更時に最初にスクロール
  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // フィルター変更時にページをリセット
  const handleStatusFilterChange = (status: string) => {
    setStatusFilter(status);
    setCurrentPage(1);
  };

  const handleSearchChange = (value: string) => {
    setSearchTerm(value);
    setCurrentPage(1);
  };

  const getStatusBadge = (status: string) => {
    if (status === 'active') {
      return (
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs bg-green-100 text-green-800">
          公開中
        </span>
      );
    }
    return (
      <span className="inline-flex items-center px-3 py-1 rounded-full text-xs bg-gray-100 text-gray-800">
        準備中
      </span>
    );
  };

  return (
    <DashboardLayout 
      title="キャラクター一覧"
      subtitle="登録されている推しキャラクターの管理"
      actions={
        <button 
          onClick={() => navigate('/characters/new')}
          className="flex items-center gap-2 px-4 py-2 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600"
        >
          <Plus size={18} />
          新規キャラクター登録
        </button>
      }
    >
      {/* フィルター・検索エリア */}
      <div className="bg-white rounded-lg shadow p-6 mb-6">
        <div className="flex flex-col md:flex-row gap-4">
          {/* 検索バー */}
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="キャラクター名、声優名で検索..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
            </div>
          </div>

          {/* ステータスフィルター */}
          <div className="flex gap-2">
            <button
              onClick={() => handleStatusFilterChange('all')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                statusFilter === 'all'
                  ? 'bg-cyan-500 text-white'
                  : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
              }`}
            >
              すべて
            </button>
            <button
              onClick={() => handleStatusFilterChange('active')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                statusFilter === 'active'
                  ? 'bg-cyan-500 text-white'
                  : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
              }`}
            >
              公開中
            </button>
            <button
              onClick={() => handleStatusFilterChange('preparing')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                statusFilter === 'preparing'
                  ? 'bg-cyan-500 text-white'
                  : 'bg-white border border-gray-300 text-gray-700 hover:bg-gray-50'
              }`}
            >
              準備中
            </button>
          </div>
        </div>
      </div>

      {/* 統計情報 */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-sm text-gray-600 mb-1">総キャラクター数</div>
          <div className="text-2xl text-gray-900">{characters.length}人</div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-sm text-gray-600 mb-1">公開中</div>
          <div className="text-2xl text-green-600">
            {characters.filter(c => c.status === 'active').length}人
          </div>
        </div>
        <div className="bg-white rounded-lg shadow p-4">
          <div className="text-sm text-gray-600 mb-1">準備中</div>
          <div className="text-2xl text-gray-600">
            {characters.filter(c => c.status === 'preparing').length}人
          </div>
        </div>
      </div>

      {/* キャラクターリスト */}
      <div className="space-y-4">
        {currentCharacters.map((character) => (
          <div 
            key={character.id} 
            className="bg-white rounded-lg shadow hover:shadow-md transition-shadow overflow-hidden"
          >
            <div className="flex items-center p-6 gap-6">
              {/* サムネイル画像 */}
              <div className="flex-shrink-0">
                <img
                  src={character.thumbnail}
                  alt={character.name}
                  className="w-20 h-28 object-cover rounded-lg"
                />
              </div>

              {/* キャラクター情報 */}
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="text-lg text-gray-900">{character.name}</h3>
                      <span className="text-sm text-gray-500">({character.nameKana})</span>
                    </div>
                    <div className="text-sm text-gray-600 mb-2">
                      <span className="text-gray-500">CV:</span> {character.cv}
                    </div>
                  </div>
                  {getStatusBadge(character.status)}
                </div>
                
                <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                  {character.description}
                </p>

                <div className="flex items-center gap-6 text-sm text-gray-500">
                  <div>
                    <span className="text-gray-400">キャラクターID:</span> {character.id}
                  </div>
                  <div>
                    <span className="text-gray-400">実装日:</span> {character.releaseDate}
                  </div>
                </div>
              </div>

              {/* アクションボタン */}
              <div className="flex-shrink-0 flex flex-col gap-2">
                <button 
                  onClick={() => navigate(`/characters/${character.id}/edit`)}
                  className="flex items-center gap-2 px-4 py-2 text-cyan-600 border border-cyan-600 rounded-lg hover:bg-cyan-50 transition-colors"
                >
                  <Edit size={16} />
                  編集
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ページネーション */}
      <div className="mt-6 flex items-center justify-between">
        <div className="text-sm text-gray-600">
          全 {filteredCharacters.length} 件中 {startIndex + 1}-{Math.min(endIndex, filteredCharacters.length)} 件を表示
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            前へ
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
            <button
              key={page}
              onClick={() => handlePageChange(page)}
              className={`px-4 py-2 rounded-lg ${
                currentPage === page
                  ? 'bg-cyan-500 text-white'
                  : 'border border-gray-300 hover:bg-gray-50'
              }`}
            >
              {page}
            </button>
          ))}
          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            次へ
          </button>
        </div>
      </div>
    </DashboardLayout>
  );
}