import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import DashboardLayout from './DashboardLayout';
import { Upload, X, Save, ArrowLeft, Plus, Trash2 } from 'lucide-react';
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

interface Dialogue {
  id: number;
  text: string;
  condition: string;
}

export default function CharacterForm() {
  const navigate = useNavigate();
  const { id } = useParams();
  const isEditMode = Boolean(id);

  const [activeTab, setActiveTab] = useState<'basic' | 'dialogue'>('basic');
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    nameKana: '',
    cv: '',
    description: '',
    releaseDate: '',
    status: 'preparing',
    thumbnail: '',
  });

  const [previewImage, setPreviewImage] = useState<string | null>(null);

  // セリフ管理用のステート
  const [dialogues, setDialogues] = useState<Dialogue[]>(
    isEditMode ? [
      { id: 1, text: 'おはよう！今日も一日頑張ろうな！', condition: 'morning' },
      { id: 2, text: 'お疲れ様！今日もいい感じだったね', condition: 'evening' },
      { id: 3, text: 'レベル5達成おめでとう！すごいじゃん！', condition: 'level5' },
    ] : []
  );
  const [previewDialogue, setPreviewDialogue] = useState<Dialogue | null>(
    dialogues.length > 0 ? dialogues[0] : null
  );

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreviewImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setPreviewImage(null);
    setFormData(prev => ({ ...prev, thumbnail: '' }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // ここで実際の保存処理を行う
    console.log('保存するデータ:', formData);
    console.log('保存するセリフ:', dialogues);
    navigate('/characters');
  };

  const handleDelete = () => {
    setIsDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    alert(`キャラクターID「${id}」を削除しました`);
    setIsDeleteDialogOpen(false);
    navigate('/characters');
  };

  // セリフ管理用の関数
  const addDialogue = () => {
    const newId = Math.max(...dialogues.map(d => d.id), 0) + 1;
    const newDialogue = { id: newId, text: '', condition: 'morning' };
    setDialogues([...dialogues, newDialogue]);
    setPreviewDialogue(newDialogue);
  };

  const removeDialogue = (id: number) => {
    setDialogues(dialogues.filter(d => d.id !== id));
    if (previewDialogue?.id === id) {
      setPreviewDialogue(dialogues.length > 1 ? dialogues[0] : null);
    }
  };

  const updateDialogue = (id: number, field: 'text' | 'condition', value: string) => {
    setDialogues(dialogues.map(d => 
      d.id === id ? { ...d, [field]: value } : d
    ));
    if (previewDialogue?.id === id) {
      setPreviewDialogue({ ...previewDialogue, [field]: value });
    }
  };

  const getConditionLabel = (condition: string) => {
    const labels: { [key: string]: string } = {
      'morning': '朝',
      'afternoon': '昼',
      'evening': '夜',
      'night': '深夜',
      'level5': 'レベル5以上',
      'level10': 'レベル10以上',
      'event': 'イベント期間',
      'first-scan': '初回スキャン時'
    };
    return labels[condition] || condition;
  };

  return (
    <DashboardLayout 
      title={isEditMode ? 'キャラクター編集' : '新規キャラクター登録'}
      subtitle={isEditMode ? 'キャラクター情報とセリフの編集' : '新しい推しキャラクターを登録'}
      actions={
        <button 
          onClick={() => navigate('/characters')}
          className="flex items-center gap-2 px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50"
        >
          <ArrowLeft size={18} />
          戻る
        </button>
      }
    >
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* タブナビゲーション */}
        <div className="bg-white rounded-lg shadow">
          <div className="flex border-b border-gray-200">
            <button
              type="button"
              onClick={() => setActiveTab('basic')}
              className={`flex-1 px-6 py-4 text-center transition-colors ${
                activeTab === 'basic'
                  ? 'border-b-2 border-cyan-500 text-cyan-600'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              基本情報
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('dialogue')}
              className={`flex-1 px-6 py-4 text-center transition-colors ${
                activeTab === 'dialogue'
                  ? 'border-b-2 border-cyan-500 text-cyan-600'
                  : 'text-gray-600 hover:text-gray-900'
              } ${!isEditMode ? 'opacity-50 cursor-not-allowed' : ''}`}
              disabled={!isEditMode}
            >
              セリフ設定
              {!isEditMode && (
                <span className="text-xs ml-2">(編集モードのみ)</span>
              )}
            </button>
          </div>
        </div>

        {/* 基本情報タブ */}
        {activeTab === 'basic' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* 左カラム：サムネイル画像 */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow p-6">
                <label className="block text-sm text-gray-700 mb-3">
                  キャラクターサムネイル <span className="text-red-500">*</span>
                </label>
                
                {previewImage ? (
                  <div className="relative">
                    <img
                      src={previewImage}
                      alt="プレビュー"
                      className="w-full h-96 object-cover rounded-lg"
                    />
                    <button
                      type="button"
                      onClick={handleRemoveImage}
                      className="absolute top-2 right-2 p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ) : (
                  <label className="flex flex-col items-center justify-center w-full h-96 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <Upload className="w-12 h-12 mb-3 text-gray-400" />
                      <p className="mb-2 text-sm text-gray-500">
                        <span className="font-semibold">クリックしてアップロード</span>
                      </p>
                      <p className="text-xs text-gray-500">PNG, JPG (推奨: 300x400px)</p>
                    </div>
                    <input
                      type="file"
                      className="hidden"
                      accept="image/*"
                      onChange={handleImageUpload}
                    />
                  </label>
                )}
                
                <p className="mt-2 text-xs text-gray-500">
                  縦長の画像を推奨します（3:4の比率）
                </p>
              </div>
            </div>

            {/* 右カラム：基本情報 */}
            <div className="lg:col-span-2 space-y-6">
              {/* 基本情報セクション */}
              <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-lg text-gray-900 mb-4">基本情報</h2>
                
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-gray-700 mb-2">
                        キャラクター名 <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="山田 優斗"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm text-gray-700 mb-2">
                        よみがな <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="text"
                        name="nameKana"
                        value={formData.nameKana}
                        onChange={handleInputChange}
                        placeholder="やまだ ゆうと"
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm text-gray-700 mb-2">
                      声優名 (CV) <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="cv"
                      value={formData.cv}
                      onChange={handleInputChange}
                      placeholder="中村悠一"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm text-gray-700 mb-2">
                      キャラクター説明 <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      placeholder="キャラクターの性格や特徴を入力してください"
                      rows={4}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm text-gray-700 mb-2">
                        実装日 <span className="text-red-500">*</span>
                      </label>
                      <input
                        type="date"
                        name="releaseDate"
                        value={formData.releaseDate}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-sm text-gray-700 mb-2">
                        ステータス <span className="text-red-500">*</span>
                      </label>
                      <select
                        name="status"
                        value={formData.status}
                        onChange={handleInputChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500"
                        required
                      >
                        <option value="preparing">準備中</option>
                        <option value="active">公開中</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* セリフ設定タブ */}
        {activeTab === 'dialogue' && isEditMode && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* 左側：セリフ設定 */}
            <div className="lg:col-span-2 space-y-6">
              {/* セリフ設定リスト */}
              <div className="bg-white rounded-lg shadow">
                <div className="p-6 border-b border-gray-200 flex items-center justify-between">
                  <h2 className="text-lg">セリフ設定リスト</h2>
                  <button
                    type="button"
                    onClick={addDialogue}
                    className="flex items-center gap-2 px-4 py-2 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600"
                  >
                    <Plus size={20} />
                    セリフを追加
                  </button>
                </div>
                
                <div className="p-6 space-y-4">
                  {dialogues.length === 0 ? (
                    <div className="text-center py-12 text-gray-500">
                      <p className="mb-4">セリフが登録されていません</p>
                      <button
                        type="button"
                        onClick={addDialogue}
                        className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600"
                      >
                        <Plus size={18} />
                        最初のセリフを追加
                      </button>
                    </div>
                  ) : (
                    dialogues.map((dialogue) => (
                      <div key={dialogue.id} className="border border-gray-200 rounded-lg p-4">
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-start">
                          {/* セリフテキスト */}
                          <div className="md:col-span-7">
                            <label className="block text-sm mb-2 text-gray-700">
                              セリフ
                            </label>
                            <textarea
                              value={dialogue.text}
                              onChange={(e) => updateDialogue(dialogue.id, 'text', e.target.value)}
                              onFocus={() => setPreviewDialogue(dialogue)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                              rows={2}
                              placeholder="セリフを入力..."
                            />
                          </div>

                          {/* 表示条件 */}
                          <div className="md:col-span-4">
                            <label className="block text-sm mb-2 text-gray-700">
                              表示条件
                            </label>
                            <select
                              value={dialogue.condition}
                              onChange={(e) => updateDialogue(dialogue.id, 'condition', e.target.value)}
                              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent"
                            >
                              <option value="morning">朝（6:00-11:59）</option>
                              <option value="afternoon">昼（12:00-17:59）</option>
                              <option value="evening">夜（18:00-23:59）</option>
                              <option value="night">深夜（0:00-5:59）</option>
                              <option value="level5">レベル5以上</option>
                              <option value="level10">レベル10以上</option>
                              <option value="event">イベント期間</option>
                              <option value="first-scan">初回スキャン時</option>
                            </select>
                          </div>

                          {/* 削除ボタン */}
                          <div className="md:col-span-1 flex items-end justify-end md:justify-start h-full">
                            <button
                              type="button"
                              onClick={() => removeDialogue(dialogue.id)}
                              className="p-2 text-red-500 hover:bg-red-50 rounded-lg"
                              title="削除"
                            >
                              <Trash2 size={20} />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>

            {/* 右側：プレビュー */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow p-6 sticky top-8">
                <h3 className="text-lg mb-4">プレビュー</h3>
                <p className="text-sm text-gray-600 mb-4">
                  アプリでの表示イメージ
                </p>
                
                {/* スマホフレーム */}
                <div className="border-4 border-gray-800 rounded-3xl overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200 aspect-[9/16] relative">
                  {/* ステータスバー */}
                  <div className="bg-white h-8 flex items-center justify-center text-xs">
                    9:41
                  </div>
                  
                  {/* キャラクター表示エリア */}
                  <div className="p-4 flex flex-col items-center justify-center h-1/2">
                    {previewImage ? (
                      <img
                        src={previewImage}
                        alt={formData.name}
                        className="w-24 h-32 object-cover rounded-lg mb-4"
                      />
                    ) : (
                      <div className="w-24 h-24 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full flex items-center justify-center text-white text-3xl mb-4">
                        {formData.name.charAt(0) || '?'}
                      </div>
                    )}
                    <p className="text-sm">{formData.name || 'キャラクター名'}</p>
                  </div>

                  {/* 吹き出し */}
                  <div className="px-4">
                    <div className="bg-white rounded-2xl p-4 shadow-lg relative">
                      <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-white rotate-45"></div>
                      <p className="text-sm relative z-10">
                        {previewDialogue?.text || 'セリフを入力してください...'}
                      </p>
                    </div>
                    
                    {/* 条件表示 */}
                    {previewDialogue && (
                      <p className="text-xs text-gray-600 text-center mt-2">
                        表示条件: {getConditionLabel(previewDialogue.condition)}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* 保存ボタン */}
        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={() => navigate('/characters')}
            className="px-6 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50"
          >
            キャンセル
          </button>
          <button
            type="submit"
            className="flex items-center gap-2 px-6 py-2 bg-cyan-500 text-white rounded-lg hover:bg-cyan-600"
          >
            <Save size={18} />
            {isEditMode ? '更新する' : '登録する'}
          </button>
          {isEditMode && (
            <button
              type="button"
              onClick={handleDelete}
              className="flex items-center gap-2 px-6 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600"
            >
              <Trash2 size={18} />
              削除する
            </button>
          )}
        </div>
      </form>

      {/* 削除確認ダイアログ */}
      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>キャラクターを削除しますか？</AlertDialogTitle>
            <AlertDialogDescription>
              この操作は取り消せません。キャラクターID「{id}」を削除します。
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