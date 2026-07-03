import React, { useState } from 'react';
import DashboardLayout from './DashboardLayout';
import { Upload, X, Plus, AlertCircle } from 'lucide-react';

export default function ProductNew() {
  const [productName, setProductName] = useState('');
  const [brandName, setBrandName] = useState('');
  const [janCode, setJanCode] = useState('');
  const [category, setCategory] = useState('');
  const [tags, setTags] = useState<string[]>(['シャンプー', 'メンズ', 'ヘアケア']);
  const [newTag, setNewTag] = useState('');
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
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

  const handleAddTag = () => {
    if (newTag.trim() && !tags.includes(newTag.trim())) {
      setTags([...tags, newTag.trim()]);
      setNewTag('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  const validateForm = () => {
    const newErrors: { [key: string]: string } = {};
    
    if (!productName.trim()) {
      newErrors.productName = '※必須項目です';
    }
    
    if (!brandName.trim()) {
      newErrors.brandName = '※必須項目です';
    }
    
    if (!janCode.trim()) {
      newErrors.janCode = '※必須項目です';
    } else if (!/^\d{13}$/.test(janCode)) {
      newErrors.janCode = '※JANコードは13桁の数字で入力してください';
    }
    
    if (!category) {
      newErrors.category = '※カテゴリを選択してください';
    }
    
    if (!uploadedImage) {
      newErrors.image = '※商品画像をアップロードしてください';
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
      // すべてのフィールドをtouchedにする
      const allTouched = {
        productName: true,
        brandName: true,
        janCode: true,
        category: true,
        image: true,
      };
      setTouched(allTouched);
      return;
    }
    
    setShowErrorBanner(false);
    alert('商品をAIモデルに登録しました');
  };

  const isFormValid = () => {
    const newErrors = validateForm();
    return Object.keys(newErrors).length === 0;
  };

  return (
    <DashboardLayout title="新規商品登録">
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
                  商品名 <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={productName}
                  onChange={(e) => {
                    setProductName(e.target.value);
                    if (touched.productName) {
                      const newErrors = validateForm();
                      setErrors(newErrors);
                    }
                  }}
                  onBlur={() => handleBlur('productName')}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                    touched.productName && errors.productName
                      ? 'border-red-500 focus:ring-red-500'
                      : 'border-gray-300 focus:ring-cyan-500 focus:border-transparent'
                  }`}
                  placeholder="例: プレミアムシャンプー"
                />
                {touched.productName && errors.productName && (
                  <p className="text-red-500 text-sm mt-1">{errors.productName}</p>
                )}
              </div>

              <div>
                <label className="block text-sm mb-2 text-gray-700">
                  ブランド名 <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={brandName}
                  onChange={(e) => {
                    setBrandName(e.target.value);
                    if (touched.brandName) {
                      const newErrors = validateForm();
                      setErrors(newErrors);
                    }
                  }}
                  onBlur={() => handleBlur('brandName')}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                    touched.brandName && errors.brandName
                      ? 'border-red-500 focus:ring-red-500'
                      : 'border-gray-300 focus:ring-cyan-500 focus:border-transparent'
                  }`}
                  placeholder="例: RE+MENS"
                />
                {touched.brandName && errors.brandName && (
                  <p className="text-red-500 text-sm mt-1">{errors.brandName}</p>
                )}
              </div>

              <div>
                <label className="block text-sm mb-2 text-gray-700">
                  JANコード <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={janCode}
                  onChange={(e) => {
                    setJanCode(e.target.value);
                    if (touched.janCode) {
                      const newErrors = validateForm();
                      setErrors(newErrors);
                    }
                  }}
                  onBlur={() => handleBlur('janCode')}
                  className={`w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
                    touched.janCode && errors.janCode
                      ? 'border-red-500 focus:ring-red-500'
                      : 'border-gray-300 focus:ring-cyan-500 focus:border-transparent'
                  }`}
                  placeholder="例: 4901234567890"
                />
                {touched.janCode && errors.janCode && (
                  <p className="text-red-500 text-sm mt-1">{errors.janCode}</p>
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
                  <option value="shampoo">シャンプー</option>
                  <option value="treatment">トリートメント</option>
                  <option value="wax">ヘアワックス</option>
                  <option value="body-soap">ボディソープ</option>
                  <option value="face-wash">洗顔料</option>
                  <option value="other">その他</option>
                </select>
                {touched.category && errors.category && (
                  <p className="text-red-500 text-sm mt-1">{errors.category}</p>
                )}
              </div>
            </div>

            {/* 右カラム：画像アップロード */}
            <div>
              <label className="block text-sm mb-2 text-gray-700">
                パッケージ写真 <span className="text-red-500">*</span>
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
                      推奨: 正方形、2000×2000px以上、PNG/JPG形式
                    </p>
                  </>
                )}
              </div>
              {touched.image && errors.image && (
                <p className="text-red-500 text-sm mt-1">{errors.image}</p>
              )}
            </div>
          </div>

          {/* AI判定用ラベルタグ */}
          <div className="mt-8 pt-8 border-t border-gray-200">
            <label className="block text-sm mb-2 text-gray-700">
              AI判定用ラベルタグ
            </label>
            <p className="text-sm text-gray-500 mb-4">
              画像認識の精度向上のため、商品の特徴を表すキーワードを追加してください
            </p>
            
            {/* タグ表示 */}
            <div className="flex flex-wrap gap-2 mb-4">
              {tags.map((tag, index) => (
                <span
                  key={index}
                  className="inline-flex items-center gap-2 px-3 py-1 bg-cyan-100 text-cyan-800 rounded-full text-sm"
                >
                  {tag}
                  <button
                    type="button"
                    onClick={() => handleRemoveTag(tag)}
                    className="hover:text-cyan-900"
                  >
                    <X size={14} />
                  </button>
                </span>
              ))}
            </div>

            {/* タグ追加 */}
            <div className="flex gap-2">
              <input
                type="text"
                value={newTag}
                onChange={(e) => setNewTag(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && (e.preventDefault(), handleAddTag())}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                placeholder="タグを入力してEnterキー"
              />
              <button
                type="button"
                onClick={handleAddTag}
                className="px-4 py-2 bg-gray-100 border border-gray-300 rounded-lg hover:bg-gray-200 flex items-center gap-2"
              >
                <Plus size={20} />
                追加
              </button>
            </div>
          </div>
        </div>

        {/* フッター */}
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 rounded-b-lg flex justify-end gap-3">
          <button
            type="button"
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
            AIモデルに登録する
          </button>
        </div>
      </form>
    </DashboardLayout>
  );
}