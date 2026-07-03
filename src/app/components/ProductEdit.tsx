import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import DashboardLayout from './DashboardLayout';
import { ArrowLeft, Upload, Save, X } from 'lucide-react';

export default function ProductEdit() {
  const { id } = useParams();
  const navigate = useNavigate();

  // ダミーデータ（実際はAPIから取得）
  const [formData, setFormData] = useState({
    id: id || 'PRD-0001',
    name: 'プレミアムシャンプー',
    brand: 'RE+MENS',
    category: 'ヘアケア',
    description: '男性の髪と頭皮を考えた本格的なシャンプーです。天然由来成分を90%以上配合し、頭皮の健康を保ちながら、髪に艶とコシを与えます。',
    price: 3200,
    points: 320,
    barcode: '4901234567890',
    janCode: '4901234567890',
    manufacturer: '株式会社RE+MENS',
    volume: '500ml',
    ingredients: '水、ラウレス硫酸Na、コカミドプロピルベタイン、グリセリン、センブリエキス、ローズマリーエキス、香料',
    image: 'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=400&h=400&fit=crop',
    status: 'active',
    registeredDate: '2024-11-20',
    updatedDate: '2024-12-10',
  });

  const [imagePreview, setImagePreview] = useState(formData.image);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('商品情報を更新しました');
    navigate('/products');
  };

  return (
    <DashboardLayout 
      title="商品詳細編集"
      actions={
        <button
          onClick={() => navigate('/products')}
          className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
        >
          <ArrowLeft size={18} />
          一覧に戻る
        </button>
      }
    >
      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* 左カラム：商品画像 */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow p-6 sticky top-6">
              <h3 className="text-lg mb-4">商品画像</h3>
              
              {/* 画像プレビュー */}
              <div className="aspect-square bg-gray-100 rounded-lg overflow-hidden mb-4">
                {imagePreview ? (
                  <img 
                    src={imagePreview} 
                    alt="商品画像"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400">
                    <Upload size={48} />
                  </div>
                )}
              </div>

              {/* 画像アップロードボタン */}
              <label className="flex items-center justify-center gap-2 px-4 py-2 border-2 border-dashed border-gray-300 rounded-lg hover:border-cyan-500 hover:bg-cyan-50 cursor-pointer transition-colors">
                <Upload size={18} />
                <span className="text-sm">画像を変更</span>
                <input 
                  type="file" 
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>

              <p className="text-xs text-gray-500 mt-2">
                推奨サイズ: 800×800px<br />
                形式: JPG, PNG
              </p>

              {/* ステータス */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <label className="block text-sm text-gray-700 mb-2">ステータス</label>
                <select
                  name="status"
                  value={formData.status}
                  onChange={handleInputChange}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                >
                  <option value="active">有効</option>
                  <option value="inactive">無効</option>
                </select>
              </div>

              {/* 登録日時情報 */}
              <div className="mt-4 pt-4 border-t border-gray-200 text-xs text-gray-500">
                <div className="flex justify-between mb-1">
                  <span>登録日:</span>
                  <span>{formData.registeredDate}</span>
                </div>
                <div className="flex justify-between">
                  <span>更新日:</span>
                  <span>{formData.updatedDate}</span>
                </div>
              </div>
            </div>
          </div>

          {/* 右カラム：商品情報フォーム */}
          <div className="lg:col-span-2 space-y-6">
            {/* 基本情報 */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg mb-4">基本情報</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-700 mb-2">商品ID</label>
                  <input
                    type="text"
                    name="id"
                    value={formData.id}
                    disabled
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-50 text-gray-500"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-700 mb-2">商品名 *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-gray-700 mb-2">ブランド名 *</label>
                    <input
                      type="text"
                      name="brand"
                      value={formData.brand}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-gray-700 mb-2">カテゴリー *</label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    >
                      <option value="ヘアケア">ヘアケア</option>
                      <option value="スキンケア">スキンケア</option>
                      <option value="ボディケア">ボディケア</option>
                      <option value="フレグランス">フレグランス</option>
                      <option value="その他">その他</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-gray-700 mb-2">商品説明</label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleInputChange}
                    rows={4}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 resize-none"
                  />
                </div>
              </div>
            </div>

            {/* 価格・ポイント情報 */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg mb-4">価格・ポイント情報</h3>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-700 mb-2">価格（税込）*</label>
                  <div className="relative">
                    <input
                      type="number"
                      name="price"
                      value={formData.price}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 pr-12 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">円</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm text-gray-700 mb-2">付与ポイント *</label>
                  <div className="relative">
                    <input
                      type="number"
                      name="points"
                      value={formData.points}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 pr-16 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500">pt</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 商品コード情報 */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg mb-4">商品コード情報</h3>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-gray-700 mb-2">バーコード</label>
                  <input
                    type="text"
                    name="barcode"
                    value={formData.barcode}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-700 mb-2">JANコード</label>
                  <input
                    type="text"
                    name="janCode"
                    value={formData.janCode}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  />
                </div>
              </div>
            </div>

            {/* 詳細情報 */}
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-lg mb-4">詳細情報</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-gray-700 mb-2">製造元</label>
                  <input
                    type="text"
                    name="manufacturer"
                    value={formData.manufacturer}
                    onChange={handleInputChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-700 mb-2">内容量</label>
                  <input
                    type="text"
                    name="volume"
                    value={formData.volume}
                    onChange={handleInputChange}
                    placeholder="例: 500ml, 100g"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                  />
                </div>

                <div>
                  <label className="block text-sm text-gray-700 mb-2">成分</label>
                  <textarea
                    name="ingredients"
                    value={formData.ingredients}
                    onChange={handleInputChange}
                    rows={3}
                    placeholder="成分を入力してください"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 resize-none"
                  />
                </div>
              </div>
            </div>

            {/* 保存ボタン */}
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={() => navigate('/products')}
                className="flex items-center gap-2 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                <X size={18} />
                キャンセル
              </button>
              <button
                type="submit"
                className="flex items-center gap-2 px-6 py-3 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600"
              >
                <Save size={18} />
                保存する
              </button>
            </div>
          </div>
        </div>
      </form>
    </DashboardLayout>
  );
}
