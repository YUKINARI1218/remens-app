import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Home,
  Scan,
  Video,
  Settings as SettingsIcon,
  Play,
  Lock,
  Clock,
  ShoppingBag,
} from 'lucide-react';
import MobileVideoLocked from './MobileVideoLocked';

interface VideoItem {
  id: number;
  title: string;
  description: string;
  duration: string;
  requiredProduct: string;
  requiredProductName: string;
  completed: boolean;
}

export default function MobileVideos() {
  const navigate = useNavigate();

  // 初期値は空っぽにしておき、あとでDBから入庫します
  const [videoList, setVideoList] = useState<VideoItem[]>([]);
  const [selectedVideo, setSelectedVideo] = useState<VideoItem | null>(null);
  const [viewedIds, setViewedIds] = useState<Set<number>>(new Set());

  useEffect(() => {
    // 🚀 バックエンド（DB）から動画リストを取得する処理
    const fetchVideos = async () => {
      try {
        const response = await fetch(
          'http://localhost:4000/api/learning-contents'
        );
        const dbData = await response.json();

        // データベースの形から、画面表示用の形に変換する
        const formattedVideos: VideoItem[] = dbData.map((item: any) => ({
          id: item.content_id,
          title: item.title,
          // DBにdescriptionとdurationのカラムが無いため、一旦固定値を入れています
          description: 'RE+MENS プロトコル動画',
          duration: '10:00',
          requiredProduct: `QR00${item.product_id}`,
          requiredProductName: `対象商品（ID: ${item.product_id}）`,
          completed: false, // ※後で視聴履歴テーブルと連携可能
        }));

        setVideoList(formattedVideos);
      } catch (error) {
        console.error('動画一覧の取得に失敗しました:', error);
      }
    };

    fetchVideos();

    // ローカルストレージからアンロック済みの動画IDを取得（UIの鍵マーク用）
    const unlockedArray = JSON.parse(
      localStorage.getItem('unlockedVideos') || '[]'
    );
    setViewedIds(new Set(unlockedArray));
  }, []);

  const isVideoUnlocked = (videoId: number) => viewedIds.has(videoId);
  const getUnlockedCount = () =>
    videoList.filter((video) => isVideoUnlocked(video.id)).length;
  // ゼロ割り算を防ぐための安全対策
  const getCompletionRate = () =>
    videoList.length > 0
      ? Math.round((getUnlockedCount() / videoList.length) * 100)
      : 0;

  const handleVideoSelect = (video: VideoItem) => {
    if (isVideoUnlocked(video.id)) {
      navigate(`/mobile/videos/${video.id}`);
    } else {
      setSelectedVideo(video); // ロックモーダルを表示
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gradient-to-b from-cyan-50 to-white max-w-md mx-auto relative">
      <div className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white p-6 pb-8 rounded-b-3xl shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-2xl">RE+MENS Academy</h1>
        </div>
        <div className="flex gap-3">
          <div className="bg-white/20 backdrop-blur-sm rounded-xl px-4 py-2 flex-1">
            <span className="text-sm opacity-90">習得率</span>
            <div className="text-xl font-bold">{getCompletionRate()}%</div>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-xl px-4 py-2 flex-1">
            <span className="text-sm opacity-90">アンロック済み</span>
            <div className="text-xl font-bold">
              {getUnlockedCount()}/{videoList.length}
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl">プロトコル動画</h2>
          <button
            onClick={() => navigate('/mobile/scan')}
            className="text-sm text-cyan-600 flex items-center gap-1 bg-cyan-50 px-3 py-1 rounded-full"
          >
            <Scan size={14} />
            <span>商品をスキャン</span>
          </button>
        </div>

        <div className="space-y-4">
          {videoList.map((video) => {
            const isUnlocked = isVideoUnlocked(video.id);
            return (
              <button
                key={video.id}
                onClick={() => handleVideoSelect(video)}
                className={`w-full bg-white rounded-2xl p-4 shadow-md transition-all text-left ${!isUnlocked ? 'opacity-60 hover:opacity-80' : 'hover:shadow-lg'}`}
              >
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-24 h-24 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-xl flex items-center justify-center relative">
                    {!isUnlocked ? (
                      <Lock className="text-white" size={32} />
                    ) : (
                      <Play className="text-white" size={32} />
                    )}
                    <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded flex items-center gap-1">
                      <Clock size={10} />
                      {video.duration}
                    </div>
                  </div>
                  <div className="flex-1 text-left">
                    <div className="flex items-start justify-between mb-1">
                      <h3 className="font-medium text-gray-900">
                        プロトコル {String(video.id).padStart(2, '0')}
                      </h3>
                      {video.completed && isUnlocked && (
                        <span className="text-xs bg-green-100 text-green-600 px-2 py-1 rounded">
                          ✓ 完了
                        </span>
                      )}
                    </div>
                    <p className="text-sm font-semibold text-gray-800 mb-1">
                      {video.title}
                    </p>
                    <p className="text-xs text-gray-600 mb-2">
                      {video.description}
                    </p>
                    {!isUnlocked ? (
                      <div className="bg-orange-50 border border-orange-200 rounded-lg p-2">
                        <div className="flex items-center gap-1 text-xs text-orange-700 mb-1">
                          <Lock size={12} />
                          <span className="font-medium">商品購入が必要</span>
                        </div>
                        <div className="flex items-center gap-1 text-xs text-orange-600">
                          <ShoppingBag size={12} />
                          <span>{video.requiredProductName}</span>
                        </div>
                      </div>
                    ) : (
                      <div className="inline-flex items-center gap-1 text-xs text-green-600 bg-green-50 px-2 py-1 rounded">
                        <Play size={12} />
                        <span>視聴可能</span>
                      </div>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {getUnlockedCount() < videoList.length && (
          <div className="mt-6 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-2xl p-6 text-white mb-20">
            <h3 className="text-lg font-bold mb-2">
              📦 動画をアンロックしよう
            </h3>
            <p className="text-sm opacity-90 mb-4">
              対象商品のQRコードをスキャンすると、対応する動画が視聴可能になります
            </p>
            <button
              onClick={() => navigate('/mobile/scan')}
              className="w-full bg-white text-cyan-600 py-3 rounded-xl font-medium hover:bg-gray-100 transition-colors"
            >
              QRコードをスキャン
            </button>
          </div>
        )}
      </div>

      <div className="absolute bottom-0 w-full bg-white border-t border-gray-200 px-6 py-4">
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
          <button className="flex flex-col items-center gap-1 text-cyan-500">
            <Video size={24} />
            <span className="text-xs">動画</span>
          </button>
          <button
            onClick={() => navigate('/mobile/settings')}
            className="flex flex-col items-center gap-1 text-gray-400"
          >
            <SettingsIcon size={24} />
            <span className="text-xs">設定</span>
          </button>
        </div>
      </div>

      {selectedVideo && (
        <MobileVideoLocked
          videoTitle={selectedVideo.title}
          requiredProduct={selectedVideo.requiredProductName}
          onClose={() => setSelectedVideo(null)}
        />
      )}
    </div>
  );
}
