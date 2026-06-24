import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ChevronLeft, Share2, Bell, Play, Pause, Clock } from 'lucide-react';

interface VideoData {
  id: number;
  title: string;
  description: string;
  duration: string;
  points: number;
}

const videosData: VideoData[] = [
  {
    id: 1,
    title: '基本の洗顔方法',
    description: '【基礎編】正しい洗顔の方法',
    duration: '5:31',
    points: 50,
  },
  {
    id: 2,
    title: '保湿の極意',
    description: '【応用編】水分補給の技術',
    duration: '7:15',
    points: 75,
  },
  {
    id: 3,
    title: '美容液の応用',
    description: '【実践編】ビタミンC美容液の使い方',
    duration: '10:42',
    points: 100,
  },
  {
    id: 4,
    title: '日焼け止めの科学',
    description: '【知識編】UV Protection の重要性',
    duration: '8:45',
    points: 80,
  },
  {
    id: 5,
    title: 'ルーティン完全版',
    description: '【総合編】完璧な美容ルーティン',
    duration: '12:30',
    points: 150,
  },
];

export default function MobileVideoPlayer() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [hasCompleted, setHasCompleted] = useState(false); // ★動画再生でtrueになります

  const videoId = parseInt(id || '1');
  const video = videosData.find((v) => v.id === videoId) || videosData[0];

  const totalSeconds = video.duration
    .split(':')
    .reduce((acc, time) => 60 * acc + +time, 0);

  // 再生時間を進める処理
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying && currentTime < totalSeconds) {
      // ✨ 仕様変更に準拠：再生が始まった時点で、視聴完了（ボタン活性化）とみなす
      if (!hasCompleted) {
        setHasCompleted(true);
      }

      interval = setInterval(() => {
        setCurrentTime((prev) => {
          const newTime = prev + 1;
          if (newTime >= totalSeconds) {
            setIsPlaying(false);
            return totalSeconds;
          }
          return newTime;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentTime, totalSeconds, hasCompleted]);

  const formatTime = (seconds: number) =>
    `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;

  // バックエンド通信処理（ボタン押下時に実行）
  const handleVideoEnd = async (contentId: number) => {
    try {
      const response = await fetch(
        'http://localhost:4000/api/video-view-logs',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            user_id: 1, // テスト用の固定ユーザーID
            content_id: contentId,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert(
          `学習完了！データベースに ${data.earned_points} ポイントが追加されました！`
        );

        // UIテスト用にローカルストレージも更新しておく
        const completedVideos = JSON.parse(
          localStorage.getItem('completedVideos') || '[]'
        );
        if (!completedVideos.includes(contentId)) {
          completedVideos.push(contentId);
          localStorage.setItem(
            'completedVideos',
            JSON.stringify(completedVideos)
          );
        }

        navigate('/mobile/videos');
      } else {
        alert(data.error);
      }
    } catch (error) {
      console.error('通信エラー:', error);
      alert('サーバーとの通信に失敗しました。');
    }
  };

  return (
    <div className="flex flex-col h-screen bg-white max-w-md mx-auto">
      <div className="flex items-center justify-between p-4 border-b border-gray-200">
        <button
          onClick={() => navigate('/mobile/videos')}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-xl font-bold">RE+MENS</h1>
        <div className="flex gap-2">
          <button className="p-2">
            <Share2 size={20} />
          </button>
          <button className="p-2">
            <Bell size={20} />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        <div className="bg-gray-200 rounded-2xl mb-6 aspect-video flex items-center justify-center">
          <div className="text-center text-gray-600">
            {isPlaying ? (
              <Pause
                size={64}
                className="mx-auto mb-2 opacity-50 cursor-pointer"
                onClick={() => setIsPlaying(false)}
              />
            ) : (
              <Play
                size={64}
                className="mx-auto mb-2 opacity-50 cursor-pointer"
                onClick={() => setIsPlaying(true)}
              />
            )}
            <p className="text-sm mt-2">
              {formatTime(currentTime)} / {video.duration}
            </p>
          </div>
        </div>

        <div className="space-y-3 mb-6">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-full py-3 bg-gray-900 text-white rounded-2xl font-medium hover:bg-gray-800 transition-colors"
          >
            {isPlaying ? '一時停止' : '再生'}
          </button>
          <div className="flex gap-3">
            <button
              onClick={() => setCurrentTime((p) => Math.max(0, p - 10))}
              className="flex-1 py-3 bg-white border-2 border-gray-900 text-gray-900 rounded-2xl font-medium"
            >
              -10秒
            </button>
            <button
              onClick={() =>
                setCurrentTime((p) => Math.min(totalSeconds, p + 10))
              }
              className="flex-1 py-3 bg-white border-2 border-gray-900 text-gray-900 rounded-2xl font-medium"
            >
              +10秒
            </button>
          </div>
        </div>

        <div className="mb-6">
          <h2 className="text-lg font-bold mb-1">{video.title}</h2>
          <p className="text-gray-700">{video.description}</p>
        </div>

        {/* ★hasCompleted の条件が緩和されたため、一度でも再生すればすぐに押せるようになります */}
        <button
          onClick={() => handleVideoEnd(video.id)}
          disabled={!hasCompleted}
          className={`w-full py-4 rounded-2xl font-bold text-lg transition-colors ${hasCompleted ? 'bg-gray-900 text-white hover:bg-gray-800' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}
        >
          学習完了してポイントGET
        </button>
        {!hasCompleted && (
          <p className="text-xs text-gray-500 text-center mt-2">
            動画を再生すると有効になります
          </p>
        )}

        <div className="mt-6">
          <div className="flex items-center gap-2 text-gray-700">
            <Clock size={20} />
            <span className="text-xl font-semibold">
              {formatTime(currentTime)}
            </span>
            <span className="text-gray-500">of {video.duration}</span>
          </div>
          <div className="mt-3 bg-gray-200 rounded-full h-2 overflow-hidden">
            <div
              className="bg-cyan-500 h-full transition-all duration-300"
              style={{ width: `${(currentTime / totalSeconds) * 100}%` }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
}
