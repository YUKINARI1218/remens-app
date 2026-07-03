import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Home, Scan, Video, Settings as SettingsIcon, User, Check } from 'lucide-react';

interface Character {
  id: number;
  name: string;
  description: string;
  personality: string;
  color: string;
  bgGradient: string;
}

const characters: Character[] = [
  {
    id: 1,
    name: '優しいお姉さん',
    description: '親しみやすく、優しい口調でサポートします',
    personality: '温厚で優しく、ユーザーを励まします。失敗しても責めず、次に進むことを促します。',
    color: 'pink',
    bgGradient: 'from-pink-400 to-rose-500',
  },
  {
    id: 2,
    name: 'クールビューティー',
    description: '知的で落ち着いた雰囲気のキャラクター',
    personality: '冷静で論理的。的確なアドバイスをしますが、温かみも持ち合わせています。',
    color: 'blue',
    bgGradient: 'from-blue-400 to-indigo-500',
  },
  {
    id: 3,
    name: '元気な後輩',
    description: '明るく元気いっぱいのキャラクター',
    personality: '明るくポジティブ。常に前向きで、ユーザーを楽しく応援します。',
    color: 'yellow',
    bgGradient: 'from-yellow-400 to-orange-500',
  },
  {
    id: 4,
    name: '厳しい先輩',
    description: '時に厳しく、しっかり導いてくれる',
    personality: 'ストイックで厳しめ。目標達成のために妥協を許さず、強く背中を押します。',
    color: 'purple',
    bgGradient: 'from-purple-400 to-violet-500',
  },
];

export default function MobileCharacterSelect() {
  const navigate = useNavigate();
  const [selectedCharacterId, setSelectedCharacterId] = useState<number>(1);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);

  useEffect(() => {
    // LocalStorageから選択中のキャラクターを読み込む
    const savedCharacterId = parseInt(localStorage.getItem('selectedCharacterId') || '1');
    setSelectedCharacterId(savedCharacterId);
  }, []);

  const handleCharacterClick = (character: Character) => {
    setSelectedCharacter(character);
    setShowConfirmDialog(true);
  };

  const handleConfirmChange = () => {
    if (selectedCharacter) {
      setSelectedCharacterId(selectedCharacter.id);
      localStorage.setItem('selectedCharacterId', selectedCharacter.id.toString());
      setShowConfirmDialog(false);
      setSelectedCharacter(null);
      alert(`キャラクターを「${selectedCharacter.name}」に変更しました`);
    }
  };

  const handleCancelChange = () => {
    setShowConfirmDialog(false);
    setSelectedCharacter(null);
  };

  return (
    <div className="flex flex-col h-screen bg-gray-50 max-w-md mx-auto">
      {/* ヘッダー */}
      <div className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white p-4 flex items-center gap-3">
        <button
          onClick={() => navigate('/mobile/settings')}
          className="p-2 hover:bg-white/20 rounded-lg transition-colors"
        >
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-xl">キャラ変更</h1>
      </div>

      {/* メインコンテンツ */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className="mb-4">
          <p className="text-gray-700 text-sm">
            あなたをサポートするキャラクターを選択してください
          </p>
        </div>

        {/* キャラクター一覧 */}
        <div className="space-y-4">
          {characters.map((character) => (
            <button
              key={character.id}
              onClick={() => handleCharacterClick(character)}
              className={`w-full bg-white rounded-2xl p-4 shadow-md transition-all hover:shadow-lg ${
                selectedCharacterId === character.id ? 'ring-2 ring-cyan-500' : ''
              }`}
            >
              <div className="flex items-center gap-4">
                {/* キャラクターアイコン */}
                <div className={`w-16 h-16 rounded-full bg-gradient-to-br ${character.bgGradient} flex items-center justify-center flex-shrink-0`}>
                  <User className="text-white" size={32} />
                </div>

                {/* キャラクター情報 */}
                <div className="flex-1 text-left">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-bold text-gray-900">{character.name}</h3>
                    {selectedCharacterId === character.id && (
                      <span className="bg-cyan-100 text-cyan-600 text-xs px-2 py-1 rounded-full flex items-center gap-1">
                        <Check size={12} />
                        選択中
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600">{character.description}</p>
                </div>

                {/* 矢印 */}
                <ChevronLeft className="text-gray-400 rotate-180" size={20} />
              </div>
            </button>
          ))}
        </div>

        {/* 説明 */}
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-2xl p-4">
          <p className="text-sm text-blue-800">
            💡 キャラクターによって、応援メッセージや習慣化ログの励ましの言葉が変わります
          </p>
        </div>
      </div>

      {/* フッターナビゲーション */}
      <div className="bg-white border-t border-gray-200 px-6 py-4">
        <div className="flex justify-around items-center">
          <button
            onClick={() => navigate('/mobile')}
            className="flex flex-col items-center gap-1 text-gray-400"
          >
            <Home size={24} />
            <span className="text-xs">ホーム</span>
          </button>
          <button
            onClick={() => navigate('/mobile/scan')}
            className="flex flex-col items-center gap-1 text-gray-400"
          >
            <Scan size={24} />
            <span className="text-xs">スキャン</span>
          </button>
          <button
            onClick={() => navigate('/mobile/videos')}
            className="flex flex-col items-center gap-1 text-gray-400"
          >
            <Video size={24} />
            <span className="text-xs">動画</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-cyan-500">
            <SettingsIcon size={24} />
            <span className="text-xs">設定</span>
          </button>
        </div>
      </div>

      {/* キャラ変更確認ダイアログ */}
      {showConfirmDialog && selectedCharacter && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 max-w-md mx-auto">
          <div className="bg-white rounded-3xl p-6 m-6 w-full max-w-sm">
            {/* ヘッダー */}
            <div className="text-center mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">キャラクター変更</h2>
              <p className="text-sm text-gray-600">このキャラクターに変更しますか？</p>
            </div>

            {/* キャラクター情報 */}
            <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 mb-6">
              {/* アイコン */}
              <div className={`w-24 h-24 rounded-full bg-gradient-to-br ${selectedCharacter.bgGradient} flex items-center justify-center mx-auto mb-4`}>
                <User className="text-white" size={48} />
              </div>

              {/* 名前 */}
              <h3 className="text-xl font-bold text-gray-900 text-center mb-2">
                {selectedCharacter.name}
              </h3>

              {/* 説明 */}
              <p className="text-sm text-gray-700 text-center mb-4">
                {selectedCharacter.description}
              </p>

              {/* 性格 */}
              <div className="bg-white rounded-xl p-4">
                <h4 className="text-xs font-semibold text-gray-500 mb-2">性格・特徴</h4>
                <p className="text-sm text-gray-700">
                  {selectedCharacter.personality}
                </p>
              </div>
            </div>

            {/* セリフサンプル */}
            <div className="bg-gradient-to-br from-cyan-50 to-blue-50 rounded-2xl p-4 mb-6">
              <p className="text-xs text-gray-600 mb-2">💬 応援メッセージサンプル</p>
              <p className="text-sm text-gray-800 italic">
                {selectedCharacter.id === 1 && '「今日も頑張りましたね！明日も一緒に美しくなりましょう♪」'}
                {selectedCharacter.id === 2 && '「計画通りに進んでいますね。この調子で継続しましょう。」'}
                {selectedCharacter.id === 3 && '「わぁ！すごいです！今日もバッチリですね！✨」'}
                {selectedCharacter.id === 4 && '「悪くない。だが、もっと上を目指せるはずだ。」'}
              </p>
            </div>

            {/* ボタン */}
            <div className="flex gap-3">
              <button
                onClick={handleCancelChange}
                className="flex-1 py-3 px-4 bg-white border-2 border-gray-900 text-gray-900 rounded-2xl font-medium hover:bg-gray-50 transition-colors"
              >
                キャンセル
              </button>
              <button
                onClick={handleConfirmChange}
                className="flex-1 py-3 px-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white rounded-2xl font-medium hover:from-cyan-600 hover:to-blue-700 transition-colors"
              >
                変更する
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
