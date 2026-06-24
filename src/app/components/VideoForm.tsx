import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import DashboardLayout from './DashboardLayout';
import { Upload, X, Search, Youtube, Video, Image as ImageIcon, ArrowLeft } from 'lucide-react';

export default function VideoForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = !!id;

  const [formData, setFormData] = useState({
    title: isEditMode ? 'スカルプケアの基礎 - 正しい頭皮マッサージ方法' : '',
    description: isEditMode ? 'この動画では、頭皮の健康を保つための正しいマッサージ方法を学びます。' : '',
    category: isEditMode ? 'basic' : 'basic',
    videoSource: isEditMode ? 'youtube' : 'youtube',
    youtubeUrl: isEditMode ? 'https://www.youtube.com/watch?v=example' : '',
    unlockProduct: isEditMode ? 'PRD-0001' : '',
    status: isEditMode ? 'published' : 'draft',
  });

  const [thumbnailPreview, setThumbnailPreview] = useState<string | null>(
    isEditMode ? 'https://images.unsplash.com/photo-1512484776495-a09d92e87c3b?w=400&h=225&fit=crop' : null
  );
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [showProductSearch, setShowProductSearch] = useState(false);
  const [productSearchTerm, setProductSearchTerm] = useState('');

  // ダミーの商品データ
  const products = [
    { id: 'PRD-0001', name: 'プレミアムシャンプー', brand: 'RE+MENS' },
    { id: 'PRD-0002', name: 'ヘアトリートメント', brand: 'RE+MENS' },
    { id: 'PRD-0003', name: 'ボディソープ', brand: 'メンズケア' },
    { id: 'PRD-0004', name: 'ヘアワックス スタイリング', brand: 'スタイルプロ' },
    { id: 'PRD-0005', name: 'フェイスウォッシュ', brand: 'RE+MENS' },
    { id: 'PRD-0006', name: 'スカルプケアローション', brand: 'ヘアケアラボ' },
    { id: 'PRD-0007', name: 'オールインワンジェル', brand: 'メンズケア' },
  ];

  const filteredProducts = products.filter(product =>
    product.id.toLowerCase().includes(productSearchTerm.toLowerCase()) ||
    product.name.toLowerCase().includes(productSearchTerm.toLowerCase()) ||
    product.brand.toLowerCase().includes(productSearchTerm.toLowerCase())
  );

  const handleThumbnailUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setThumbnailPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleVideoFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setVideoFile(file);
    }
  };

  const handleProductSelect = (productId: string) => {
    setFormData({ ...formData, unlockProduct: productId });
    setShowProductSearch(false);
    setProductSearchTerm('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert(isEditMode ? '動画を更新しました' : '動画を登録しました');
    navigate('/videos');
  };

  const selectedProduct = products.find(p => p.id === formData.unlockProduct);

  return (
    <DashboardLayout 
      title={isEditMode ? '動画コンテンツ編集' : '動画コンテンツ登録'}
      actions={
        <button
          onClick={() => navigate('/videos')}
          className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
        >
          <ArrowLeft size={18} />
          一覧に戻る
        </button>
      }
    >
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* メインフォーム */}
          <div className="lg:col-span-2 space-y-6">
            {/* 基本情報 */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg mb-4">基本情報</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-700 mb-2">
                    動画タイトル <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    placeholder="動画のタイトルを入力"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-700 mb-2">
                    カテゴリ <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  >
                    <option value="basic">基礎編</option>
                    <option value="advanced">応用編</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm text-gray-700 mb-2">
                    説明文
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    rows={4}
                    placeholder="動画の内容について説明を入力"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-700 mb-2">
                    サムネイル画像
                  </label>
                  {thumbnailPreview ? (
                    <div className="relative inline-block">
                      <img 
                        src={thumbnailPreview} 
                        alt="サムネイル" 
                        className="w-64 h-36 object-cover rounded-lg"
                      />
                      <button
                        type="button"
                        onClick={() => setThumbnailPreview(null)}
                        className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full hover:bg-red-600"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  ) : (
                    <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
                      <ImageIcon className="text-gray-400 mb-2" size={32} />
                      <span className="text-sm text-gray-500">クリックして画像をアップロード</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleThumbnailUpload}
                        className="hidden"
                      />
                    </label>
                  )}
                </div>
              </div>
            </div>

            {/* 動画ソース */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg mb-4">動画ソース</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-700 mb-2">
                    動画の種類
                  </label>
                  <div className="flex gap-4">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="videoSource"
                        value="youtube"
                        checked={formData.videoSource === 'youtube'}
                        onChange={(e) => setFormData({ ...formData, videoSource: e.target.value })}
                        className="text-cyan-500 focus:ring-cyan-500"
                      />
                      <Youtube size={20} className="text-red-600" />
                      <span>YouTube URL</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input
                        type="radio"
                        name="videoSource"
                        value="upload"
                        checked={formData.videoSource === 'upload'}
                        onChange={(e) => setFormData({ ...formData, videoSource: e.target.value })}
                        className="text-cyan-500 focus:ring-cyan-500"
                      />
                      <Video size={20} className="text-cyan-600" />
                      <span>ファイルアップロード</span>
                    </label>
                  </div>
                </div>

                {formData.videoSource === 'youtube' ? (
                  <div>
                    <label className="block text-sm text-gray-700 mb-2">
                      YouTube URL <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="url"
                      value={formData.youtubeUrl}
                      onChange={(e) => setFormData({ ...formData, youtubeUrl: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                      placeholder="https://www.youtube.com/watch?v=..."
                      required
                    />
                  </div>
                ) : (
                  <div>
                    <label className="block text-sm text-gray-700 mb-2">
                      動画ファイル <span className="text-red-500">*</span>
                    </label>
                    {videoFile ? (
                      <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
                        <Video className="text-cyan-600" size={24} />
                        <div className="flex-1">
                          <p className="text-sm text-gray-900">{videoFile.name}</p>
                          <p className="text-xs text-gray-500">
                            {(videoFile.size / 1024 / 1024).toFixed(2)} MB
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => setVideoFile(null)}
                          className="p-1 text-red-600 hover:bg-red-50 rounded"
                        >
                          <X size={20} />
                        </button>
                      </div>
                    ) : (
                      <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
                        <Upload className="text-gray-400 mb-2" size={32} />
                        <span className="text-sm text-gray-500">クリックして動画ファイルをアップロード</span>
                        <span className="text-xs text-gray-400 mt-1">MP4, MOV, AVI（最大500MB）</span>
                        <input
                          type="file"
                          accept="video/*"
                          onChange={handleVideoFileUpload}
                          className="hidden"
                        />
                      </label>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* サイドバー */}
          <div className="space-y-6">
            {/* ロック解除設定 */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg mb-4">ロック解除設定</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-700 mb-2">
                    ロック解除に必要な商品 <span className="text-red-500">*</span>
                  </label>
                  
                  <div className="relative">
                    <button
                      type="button"
                      onClick={() => setShowProductSearch(!showProductSearch)}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg text-left flex items-center justify-between hover:bg-gray-50"
                    >
                      {selectedProduct ? (
                        <div>
                          <p className="text-sm text-gray-900">{selectedProduct.name}</p>
                          <p className="text-xs text-gray-500">{selectedProduct.id} - {selectedProduct.brand}</p>
                        </div>
                      ) : (
                        <span className="text-gray-500">商品を選択してください</span>
                      )}
                      <Search size={20} className="text-gray-400" />
                    </button>

                    {showProductSearch && (
                      <div className="absolute z-10 w-full mt-2 bg-white border border-gray-300 rounded-lg shadow-lg">
                        <div className="p-3 border-b">
                          <input
                            type="text"
                            value={productSearchTerm}
                            onChange={(e) => setProductSearchTerm(e.target.value)}
                            placeholder="商品を検索..."
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                            autoFocus
                          />
                        </div>
                        <div className="max-h-64 overflow-y-auto">
                          {filteredProducts.map((product) => (
                            <button
                              key={product.id}
                              type="button"
                              onClick={() => handleProductSelect(product.id)}
                              className="w-full px-4 py-3 text-left hover:bg-gray-50 border-b border-gray-100 last:border-b-0"
                            >
                              <p className="text-sm text-gray-900">{product.name}</p>
                              <p className="text-xs text-gray-500">{product.id} - {product.brand}</p>
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <p className="text-xs text-gray-500 mt-2">
                    ユーザーがこの商品をスキャンすると、この動画が視聴可能になります
                  </p>
                </div>

                <div>
                  <label className="block text-sm text-gray-700 mb-2">
                    商品ID直接入力
                  </label>
                  <input
                    type="text"
                    value={formData.unlockProduct}
                    onChange={(e) => setFormData({ ...formData, unlockProduct: e.target.value })}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    placeholder="PRD-0001"
                  />
                </div>
              </div>
            </div>

            {/* 公開設定 */}
            <div className="bg-white rounded-lg shadow p-6">
              <h2 className="text-lg mb-4">公開設定</h2>
              
              <div className="space-y-3">
                <label className="flex items-center gap-3 p-3 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
                  <input
                    type="radio"
                    name="status"
                    value="published"
                    checked={formData.status === 'published'}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="text-cyan-500 focus:ring-cyan-500"
                  />
                  <div>
                    <p className="text-sm text-gray-900">公開</p>
                    <p className="text-xs text-gray-500">ユーザーが視聴できます</p>
                  </div>
                </label>

                <label className="flex items-center gap-3 p-3 border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50">
                  <input
                    type="radio"
                    name="status"
                    value="draft"
                    checked={formData.status === 'draft'}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="text-cyan-500 focus:ring-cyan-500"
                  />
                  <div>
                    <p className="text-sm text-gray-900">非公開</p>
                    <p className="text-xs text-gray-500">管理者のみ表示されます</p>
                  </div>
                </label>
              </div>
            </div>

            {/* 保存ボタン */}
            <button
              type="submit"
              className="w-full px-6 py-3 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600"
            >
              {isEditMode ? '更新する' : '登録する'}
            </button>
          </div>
        </div>
      </form>
    </DashboardLayout>
  );
}
