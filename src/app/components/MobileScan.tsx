import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Home,
  Scan,
  Video,
  Settings as SettingsIcon,
  ChevronLeft,
  CheckCircle,
  Unlock,
  Gift,
} from 'lucide-react';
// ① カメラ起動の魔法のパッケージを読み込む！
import { Scanner, IDetectedBarcode } from '@yudiel/react-qr-scanner';

interface Product {
  id: string;
  name: string;
  unlockVideoId: number;
  videoTitle: string;
  points: number;
}

// テスト用のデータ（UI表示の補完用に使用します）
const products: Product[] = [
  {
    id: 'QR001',
    name: 'Oil Control Face Wash',
    unlockVideoId: 1,
    videoTitle: '基本の洗顔方法',
    points: 50,
  },
  {
    id: 'QR002',
    name: 'Hydrating Toner',
    unlockVideoId: 2,
    videoTitle: '保湿の極意',
    points: 75,
  },
  {
    id: 'QR003',
    name: 'Vitamin C Serum',
    unlockVideoId: 3,
    videoTitle: '美容液の応用',
    points: 100,
  },
  {
    id: 'QR004',
    name: 'UV Protection Cream',
    unlockVideoId: 4,
    videoTitle: '日焼け止めの科学',
    points: 80,
  },
  {
    id: 'QR005',
    name: 'Complete Routine Set',
    unlockVideoId: 5,
    points: 150,
    videoTitle: 'ルーティン完全版',
  },
];

export default function MobileScan() {
  const navigate = useNavigate();

  // ② チームの命名規約に合わせたState（状態管理）
  const [scannedCode, setScannedCode] = useState<string | null>(null);
  const [scanResult, setScanResult] = useState<Product | null>(null);
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [scanError, setScanError] = useState<string | null>(null);

  const [showSuccess, setShowSuccess] = useState<boolean>(false);

  // ③ 実際のカメラから文字列を読み取った瞬間に走る通信処理！
  const handleScan = async (detectedCodes: IDetectedBarcode[]) => {
    console.log('カメラの検知テスト:', detectedCodes);

    // 既に処理中だったり、成功画面が出ている時は無視する（重複防止）
    if (isScanning || showSuccess || detectedCodes.length === 0) return;

    // 読み取ったQRの文字列をStateに保存
    const code = detectedCodes[0].rawValue;
    setScannedCode(code);
    setIsScanning(true);
    setScanError(null);

    try {
      // 🚀 本物のバックエンド（Node.js）にQRデータを送信！
      const response = await fetch('http://localhost:4000/api/scan', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          user_id: 1, // テスト用の固定ユーザーID（kenji_test）
          qr_code_hash: code,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        // DB側の処理が成功したら、対応する商品データを特定してUIにセット
        const matchedProduct = products.find((p) => p.id === code) || {
          id: code,
          name: data.product_name,
          unlockVideoId: 1,
          videoTitle: '対象のプロトコル動画',
          points: data.earned_points,
        };

        setScanResult({
          ...matchedProduct,
          points: data.earned_points, // DBから返ってきたポイントを優先して表示
        });

        setIsScanning(false);
        setShowSuccess(true);

        // 動画一覧画面の鍵を外すテストがスムーズに出来るよう、localStorageも連動させます
        const unlockedVideos = JSON.parse(
          localStorage.getItem('unlockedVideos') || '[]'
        );
        const unlockId = matchedProduct.unlockVideoId;
        if (!unlockedVideos.includes(unlockId)) {
          unlockedVideos.push(unlockId);
          localStorage.setItem(
            'unlockedVideos',
            JSON.stringify(unlockedVideos)
          );
        }
      } else {
        // エラー時（DBにないQRコード、または本日スキャン済みなど）
        alert(data.error);
        setIsScanning(false);
      }
    } catch (error) {
      console.error('通信エラー:', error);
      alert('サーバーとの通信に失敗しました。');
      setIsScanning(false);
    }
  };

  const handleViewVideo = () => {
    navigate('/mobile/videos');
  };

  const handleContinueScan = () => {
    setScanResult(null);
    setShowSuccess(false);
    setScannedCode(null);
  };

  return (
    <div className="flex flex-col h-screen bg-gray-900 max-w-md mx-auto">
      {/* ヘッダー */}
      <div className="bg-black/50 text-white p-4 flex items-center gap-3 absolute top-0 left-0 right-0 z-10">
        <button
          onClick={() => navigate('/mobile')}
          className="p-2 hover:bg-white/20 rounded-lg transition-colors"
        >
          <ChevronLeft size={24} />
        </button>
        <h1 className="text-xl">商品QRコード読み取り</h1>
      </div>

      {/* カメラビュー領域 */}
      <div className="flex-1 flex items-center justify-center relative">
        <div className="w-full h-full bg-gray-900 flex items-center justify-center">
          {isScanning ? (
            <div className="text-center text-white z-20 relative">
              <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-cyan-500 mx-auto mb-4"></div>
              <p className="text-lg">通信中...</p>
              <p className="text-sm text-gray-400 mt-2">
                読み取ったデータ: {scannedCode}
              </p>
            </div>
          ) : showSuccess && scanResult ? (
            <div className="text-center text-white px-6 w-full z-20 relative pt-10">
              {/* 成功アイコン */}
              <div className="bg-green-500 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4 animate-bounce">
                <CheckCircle size={48} />
              </div>
              <h2 className="text-2xl font-bold mb-4">認識成功！</h2>
              {/* 商品情報 */}
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 mb-4">
                <p className="text-sm text-gray-300 mb-2">Product</p>
                <p className="text-xl font-bold">{scanResult.name}</p>
              </div>
              {/* 動画アンロック */}
              <button
                onClick={handleViewVideo}
                className="w-full bg-gradient-to-r from-purple-500 to-pink-600 rounded-2xl p-5 mb-3 hover:from-purple-600 hover:to-pink-700 transition-all shadow-lg"
              >
                <div className="flex items-center justify-center gap-2 mb-1">
                  <Unlock size={24} />
                  <p className="text-xl font-bold">動画ロック解除！</p>
                </div>
                <p className="text-sm opacity-90">動画を見る</p>
                <p className="text-sm mt-2">「{scanResult.videoTitle}」</p>
              </button>
              {/* ポイント獲得 */}
              <div className="bg-gradient-to-r from-yellow-500 to-orange-500 rounded-2xl p-4 mb-6">
                <div className="flex items-center justify-center gap-2">
                  <Gift size={24} />
                  <p className="text-xl font-bold">
                    +{scanResult.points} pt 獲得！
                  </p>
                </div>
              </div>
              <button
                onClick={handleContinueScan}
                className="w-full bg-white/20 backdrop-blur-sm text-white py-4 rounded-2xl font-medium hover:bg-white/30 transition-all"
              >
                続けてスキャン
              </button>
            </div>
          ) : (
            <>
              {/* ④ 実際のカメラ映像を背景として全画面に敷き詰める */}
              <div className="absolute inset-0 z-0">
                <Scanner
                  onScan={handleScan}
                  onError={(error) => setScanError(error.message)}
                  styles={{
                    video: {
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                    },
                  }}
                />
              </div>

              {/* QRコードスキャンの水色フレーム（カメラの上に重ねる） */}
              <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
                <div className="w-64 h-64 border-4 border-cyan-500 rounded-3xl relative overflow-hidden">
                  {/* コーナー装飾 */}
                  <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-cyan-400 -m-1"></div>
                  <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-cyan-400 -m-1"></div>
                  <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-cyan-400 -m-1"></div>
                  <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-cyan-400 -m-1"></div>
                  {/* スキャンラインアニメーション */}
                  <div className="absolute top-0 left-0 right-0 h-1 bg-cyan-400 animate-scan-line"></div>
                </div>
              </div>

              <div className="absolute bottom-32 left-0 right-0 text-center text-white px-6 z-10 drop-shadow-md">
                <p className="text-lg mb-2 font-bold">
                  商品のQRコードを枠内に収めてください
                </p>
                <p className="text-sm text-gray-200">
                  読み取ると対象動画がアンロックされます
                </p>
              </div>
            </>
          )}
        </div>
      </div>

      {/* ボトムコントロール */}
      {!showSuccess && (
        <div className="bg-black/80 p-6 z-20">
          <button
            disabled={true}
            className="w-full bg-cyan-500/50 disabled:bg-cyan-900 text-white py-4 rounded-2xl transition-colors text-lg font-medium mb-3 flex justify-center items-center gap-2"
          >
            {isScanning ? (
              'スキャン中...'
            ) : (
              <>
                <span className="relative flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                </span>
                カメラ起動中
              </>
            )}
          </button>
          <button
            onClick={() => navigate('/mobile')}
            className="w-full bg-gray-700 hover:bg-gray-600 text-white py-3 rounded-2xl transition-colors"
          >
            戻る
          </button>
        </div>
      )}

      {/* フッターナビゲーション */}
      <div className="bg-white border-t border-gray-200 px-6 py-4 z-20 relative">
        <div className="flex justify-around items-center">
          <button
            onClick={() => navigate('/mobile')}
            className="flex flex-col items-center gap-1 text-gray-400"
          >
            <Home size={24} />
            <span className="text-xs">ホーム</span>
          </button>
          <button className="flex flex-col items-center gap-1 text-cyan-500">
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
          <button
            onClick={() => navigate('/mobile/settings')}
            className="flex flex-col items-center gap-1 text-gray-400"
          >
            <SettingsIcon size={24} />
            <span className="text-xs">設定</span>
          </button>
        </div>
      </div>

      <style>{`
        @keyframes scan-line {
          0% { top: 0; }
          100% { top: 100%; }
        }
        .animate-scan-line {
          animation: scan-line 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
}
