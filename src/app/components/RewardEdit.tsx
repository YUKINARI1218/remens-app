import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import DashboardLayout from './DashboardLayout';
import { Upload, X, AlertCircle } from 'lucide-react';

export default function RewardEdit() {
  const navigate = useNavigate();
  const { id } = useParams();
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
  const [loading, setLoading] = useState(true);

  // ダミーデータ（実際にはAPIから取得）
  const rewardsData: { [key: string]: any } = {
    'RWD-0001': {
      name: '限定ボイスA「おはよう」',
      description: 'キャラクターの朝の挨拶ボイスです。爽やかな声で1日の始まりを応援してくれます。',
      image: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=400&h=400&fit=crop',
      points: 500,
      type: 'digital',
      category: 'voice',
      stock: '無制限',
      status: 'publish',
    },
    'RWD-0002': {
      name: 'オリジナル壁紙セットVol.1',
      description: '高解像度のオリジナル壁紙3枚セットです。スマートフォンとPC用の両方が含まれます。',
      image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=400&h=400&fit=crop',
      points: 300,
      type: 'digital',
      category: 'wallpaper',
      stock: '無制限',
      status: 'publish',
    },
    'RWD-0003': {
      name: 'RE+MENSオリジナルタオル',
      description: '肌触りの良い高品質なタオルです。RE+MENSのロゴが刻印されています。',
      image: 'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=400&h=400&fit=crop',
      points: 1200,
      type: 'physical',
      category: 'goods',
      stock: '45',
      status: 'publish',
    },
    'RWD-0004': {
      name: '限定ボイスB「頑張って」',
      description: '応援してくれるボイスです。落ち込んだ時やモチベーションが必要な時に。',
      image: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?w=400&h=400&fit=crop',
      points: 500,
      type: 'digital',
      category: 'voice',
      stock: '無制限',
      status: 'publish',
    },
    'RWD-0005': {
      name: 'プレミアムステッカーセット',
      description: '耐水性のある高品質ステッカー5枚セット。スマホやノートPCに貼れます。',
      image: 'https://images.unsplash.com/photo-1611532736597-de2d4265fba3?w=400&h=400&fit=crop',
      points: 800,
      type: 'physical',
      category: 'goods',
      stock: '120',
      status: 'publish',
    },
    'RWD-0006': {
      name: '限定壁紙「夏バージョン」',
      description: '夏をテーマにした爽やかな壁紙です。期間限定デザイン。',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop',
      points: 200,
      type: 'digital',
      category: 'wallpaper',
      stock: '無制限',
      status: 'publish',
    },
    'RWD-0007': {
      name: '限定ボイスC「おやすみ」',
      description: '就寝前の癒しのボイスです。心地よい声で良い夢を。',
      image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400&h=400&fit=crop',
      points: 500,
      type: 'digital',
      category: 'voice',
      stock: '無制限',
      status: 'publish',
    },
    'RWD-0008': {
      name: 'オリジナルトートバッグ',
      description: 'A4サイズが入る大容量のトートバッグ。日常使いに最適です。',
      image: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?w=400&h=400&fit=crop',
      points: 1500,
      type: 'physical',
      category: 'goods',
      stock: '30',
      status: 'publish',
    },
  };

  useEffect(() => {
    // データを読み込む（実際にはAPIコール）
    if (id && rewardsData[id]) {
      const data = rewardsData[id];
      setRewardName(data.name);
      setDescription(data.description || '');
      setRewardType(data.type);
      setCategory(data.category);
      setPoints(data.points.toString());
      setStock(data.stock === '無制限' ? '' : data.stock);
      setUploadedImage(data.image);
      setPublishStatus(data.status || 'publish');
      setLoading(false);
    } else {
      // データが見つからない場合
      alert('特典データが見つかりませんでした');
      navigate('/rewards');
    }
  }, [id, navigate]);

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
    alert(`特典「${id}」を更新しました`);
    navigate('/rewards');
  };

  const isFormValid = () => {
    const newErrors = validateForm();
    return Object.keys(newErrors).length === 0;
  };

  if (loading) {
    return (
      <DashboardLayout title="特典を編集">
        <div className="bg-white rounded-lg shadow p-8 text-center">
          <p className="text-gray-600">読み込み中...</p>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout title="特典を編集">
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
          {/* 特典ID表示 */}
          <div className="mb-6 pb-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-sm text-gray-500">特典ID</span>
                <p className="text-lg text-gray-900 mt-1">{id}</p>
              </div>
            </div>
          </div>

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
                <span className="text-sm text-gray-700">公開中</span>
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
                <span className="text-sm text-gray-700">下書き</span>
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
            変更を保存
          </button>
        </div>
      </form>
    </DashboardLayout>
  );
}
