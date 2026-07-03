import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from './DashboardLayout';
import { Upload, X, AlertCircle } from 'lucide-react';

export default function RewardNew() {
  const navigate = useNavigate();
  const [rewardName, setRewardName] = useState('');
  const [description, setDescription] = useState('');
  const [rewardType, setRewardType] = useState('');
  const [category, setCategory] = useState('');
  const [points, setPoints] = useState('');
  const [stock, setStock] = useState('');
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [publishStatus, setPublishStatus] = useState('publish');
  const [errors, setErrors] = useState<{ [key: string]: string }>({});
  const [showErrorBanner, setShowErrorBanner] = useState(false);
  const [touched, setTouched] = useState<{ [key: string]: boolean }>({});

  const handleImageDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setUploadedImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setUploadedImage(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};
    
    if (!rewardName.trim()) {
      newErrors.rewardName = '※必須項目です';
    }
    
    if (!rewardType) {
      newErrors.rewardType = '※特典タイプを選択してください';
    }
    
    if (!category) {
      newErrors.category = '※カテゴリを選択してください';
    }
    
    if (!points.trim()) {
      newErrors.points = '※必須項目です';
    } else if (!/^\d+$/.test(points) || parseInt(points) <= 0) {
      newErrors.points = '※正の整数を入力してください';
    }
    
    if (rewardType === 'physical') {
      if (!stock.trim()) {
        newErrors.stock = '※リアル商品の場合、在庫数は必須です';
      } else if (!/^\d+$/.test(stock) || parseInt(stock) < 0) {
        newErrors.stock = '※0以上の整数を入力してください';
      }
    }
    
    if (!uploadedImage) {
      newErrors.image = '※特典画像をアップロードしてください';
    }
    
    return newErrors;
  };

  const handleBlur = (field: string) => {
    setTouched({ ...touched, [field]: true });
    const newErrors = validateForm();
    setErrors(newErrors);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors = validateForm();
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setShowErrorBanner(true);
      const allTouched = {
        rewardName: true,
        rewardType: true,
        category: true,
        points: true,
        stock: true,
        image: true,
      };
      setTouched(allTouched);
      return;
    }
    
    setShowErrorBanner(false);
    const statusText = publishStatus === 'publish' ? '公開' : '下書き保存';
    alert(`特典を${statusText}しました`);
    navigate('/rewards');
  };

  const isFormValid = () => {
    const newErrors = validateForm();
    return Object.keys(newErrors).length === 0;
  };

  return (
    <DashboardLayout title="新規特典を追加">
      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow">
        {/* エラーバナー */}
        {showErrorBanner && Object.keys(errors).length > 0 && (
          <div className="bg-red-50 border-l-4 border-red-500 p-4 m-6 rounded">
            <div className="flex items-center">
              <AlertCircle className="text-red-500 mr-3" size={24} />
              <div>
                <p className="text-red-800">入力内容に不備があります</p>
                <p className="text-sm text-red-600 mt-1">
                  必須項目を入力してください
                </p>
              </div>
            </div>
          </div>
        )}

        <div className="p-6">
          {/* 2カラムレイアウト */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* 左カラム：基本情報 */}
            <div className="space-y-6">
              <div>
                <label className="block text-sm mb-2 text-gray-700">
                  特典名 <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={rewardName}
                  onChange={(e) => {
                    setRewardName(e.target.value);
                    if (touched.rewardName) {
                      const newErrors = validateForm();
                      setErrors(newErrors);
                    }
                  }}
                  onBlur={() => handleBlur('rewardName')}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                    touched.rewardName && errors.rewardName
                      ? 'border-red-500 focus:ring-red-500'
                      : 'border-gray-300 focus:ring-cyan-500 focus:border-transparent'
                  }`}
                  placeholder="例: 限定ボイス「おはよう」"
                />
                {touched.rewardName && errors.rewardName && (
                  <p className="text-red-500 text-sm mt-1">{errors.rewardName}</p>
                )}
              </div>

              <div>
                <label className="block text-sm mb-2 text-gray-700">
                  特典の説明
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  rows={4}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent resize-none"
                  placeholder="特典の詳細説明を入力してください"
                />
              </div>

              <div>
                <label className="block text-sm mb-2 text-gray-700">
                  特典タイプ <span className="text-red-500">*</span>
                </label>
                <select
                  value={rewardType}
                  onChange={(e) => {
                    setRewardType(e.target.value);
                    if (touched.rewardType) {
                      const newErrors = validateForm();
                      setErrors(newErrors);
                    }
                  }}
                  onBlur={() => handleBlur('rewardType')}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                    touched.rewardType && errors.rewardType
                      ? 'border-red-500 focus:ring-red-500'
                      : 'border-gray-300 focus:ring-cyan-500 focus:border-transparent'
                  }`}
                >
                  <option value="">選択してください</option>
                  <option value="digital">デジタル</option>
                  <option value="physical">リアル商品</option>
                </select>
                {touched.rewardType && errors.rewardType && (
                  <p className="text-red-500 text-sm mt-1">{errors.rewardType}</p>
                )}
              </div>

              <div>
                <label className="block text-sm mb-2 text-gray-700">
                  カテゴリ <span className="text-red-500">*</span>
                </label>
                <select
                  value={category}
                  onChange={(e) => {
                    setCategory(e.target.value);
                    if (touched.category) {
                      const newErrors = validateForm();
                      setErrors(newErrors);
                    }
                  }}
                  onBlur={() => handleBlur('category')}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                    touched.category && errors.category
                      ? 'border-red-500 focus:ring-red-500'
                      : 'border-gray-300 focus:ring-cyan-500 focus:border-transparent'
                  }`}
                >
                  <option value="">選択してください</option>
                  <option value="voice">限定ボイス</option>
                  <option value="wallpaper">壁紙</option>
                  <option value="goods">グッズ</option>
                  <option value="other">その他</option>
                </select>
                {touched.category && errors.category && (
                  <p className="text-red-500 text-sm mt-1">{errors.category}</p>
                )}
              </div>

              <div>
                <label className="block text-sm mb-2 text-gray-700">
                  必要ポイント <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <input
                    type="text"
                    value={points}
                    onChange={(e) => {
                      setPoints(e.target.value);
                      if (touched.points) {
                        const newErrors = validateForm();
                        setErrors(newErrors);
                      }
                    }}
                    onBlur={() => handleBlur('points')}
                    className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                      touched.points && errors.points
                        ? 'border-red-500 focus:ring-red-500'
                        : 'border-gray-300 focus:ring-cyan-500 focus:border-transparent'
                    }`}
                    placeholder="例: 500"
                  />
                  <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500">
                    pt
                  </span>
                </div>
                {touched.points && errors.points && (
                  <p className="text-red-500 text-sm mt-1">{errors.points}</p>
                )}
              </div>

              {rewardType === 'physical' && (
                <div>
                  <label className="block text-sm mb-2 text-gray-700">
                    在庫数 <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={stock}
                      onChange={(e) => {
                        setStock(e.target.value);
                        if (touched.stock) {
                          const newErrors = validateForm();
                          setErrors(newErrors);
                        }
                      }}
                      onBlur={() => handleBlur('stock')}
                      className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                        touched.stock && errors.stock
                          ? 'border-red-500 focus:ring-red-500'
                          : 'border-gray-300 focus:ring-cyan-500 focus:border-transparent'
                      }`}
                      placeholder="例: 100"
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500">
                      個
                    </span>
                  </div>
                  {touched.stock && errors.stock && (
                    <p className="text-red-500 text-sm mt-1">{errors.stock}</p>
                  )}
                  <p className="text-xs text-gray-500 mt-1">
                    ※デジタル特典の場合は在庫数の設定は不要です
                  </p>
                </div>
              )}
            </div>

            {/* 右カラム：画像アップロード */}
            <div>
              <label className="block text-sm mb-2 text-gray-700">
                特典画像 <span className="text-red-500">*</span>
              </label>
              <div
                onDrop={handleImageDrop}
                onDragOver={(e) => e.preventDefault()}
                className={`border-2 border-dashed rounded-lg p-8 text-center hover:border-cyan-500 transition-colors cursor-pointer bg-gray-50 ${
                  touched.image && errors.image
                    ? 'border-red-500'
                    : 'border-gray-300'
                }`}
              >
                {uploadedImage ? (
                  <div className="relative">
                    <img 
                      src={uploadedImage} 
                      alt="Preview" 
                      className="max-h-96 mx-auto rounded-lg"
                    />
                    <button
                      type="button"
                      onClick={() => setUploadedImage(null)}
                      className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600"
                    >
                      <X size={20} />
                    </button>
                  </div>
                ) : (
                  <>
                    <Upload className="mx-auto text-gray-400 mb-4" size={48} />
                    <p className="text-gray-600 mb-2">
                      画像をドラッグ＆ドロップ
                    </p>
                    <p className="text-sm text-gray-500 mb-4">
                      または
                    </p>
                    <label className="inline-block px-6 py-2 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600 cursor-pointer">
                      ファイルを選択
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageSelect}
                        className="hidden"
                      />
                    </label>
                    <p className="text-xs text-gray-500 mt-4">
                      推奨: 正方形、1000×1000px以上、PNG/JPG形式
                    </p>
                  </>
                )}
              </div>
              {touched.image && errors.image && (
                <p className="text-red-500 text-sm mt-1">{errors.image}</p>
              )}
            </div>
          </div>

          {/* 公開設定 */}
          <div className="mt-8 pt-8 border-t border-gray-200">
            <label className="block text-sm mb-3 text-gray-700">
              公開設定
            </label>
            <div className="flex gap-4">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="publishStatus"
                  value="publish"
                  checked={publishStatus === 'publish'}
                  onChange={(e) => setPublishStatus(e.target.value)}
                  className="w-4 h-4 text-cyan-500 focus:ring-cyan-500"
                />
                <span className="text-sm text-gray-700">すぐに公開する</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="publishStatus"
                  value="draft"
                  checked={publishStatus === 'draft'}
                  onChange={(e) => setPublishStatus(e.target.value)}
                  className="w-4 h-4 text-cyan-500 focus:ring-cyan-500"
                />
                <span className="text-sm text-gray-700">下書きとして保存</span>
              </label>
            </div>
          </div>
        </div>

        {/* フッター */}
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 rounded-b-lg flex justify-end gap-3">
          <button
            type="button"
            onClick={() => navigate('/rewards')}
            className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-100"
          >
            キャンセル
          </button>
          <button
            type="submit"
            className={`px-6 py-2 rounded-lg transition-colors ${
              isFormValid()
                ? 'bg-cyan-500 text-white hover:bg-cyan-600'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            {publishStatus === 'publish' ? '公開する' : '下書き保存'}
          </button>
        </div>
      </form>
    </DashboardLayout>
  );
}
