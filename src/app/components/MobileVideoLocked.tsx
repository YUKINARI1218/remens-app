import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, X } from 'lucide-react';

interface MobileVideoLockedProps {
  videoTitle: string;
  requiredProduct: string;
  onClose: () => void;
}

export default function MobileVideoLocked({ videoTitle, requiredProduct, onClose }: MobileVideoLockedProps) {
  const navigate = useNavigate();

  const handleScanClick = () => {
    navigate('/mobile/scan');
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 max-w-md mx-auto">
      <div className="bg-white rounded-3xl p-6 m-6 w-full max-w-sm">
        {/* ヘッダー */}
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-900">ACCESS DENIED</h1>
          <Lock className="text-yellow-600" size={32} />
        </div>

        {/* サブヘッダー */}
        <div className="mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-1">Video Access</h2>
          <p className="text-sm text-gray-500">Unlock the content!</p>
        </div>

        {/* メインコンテンツ */}
        <div className="mb-8">
          <div className="flex items-start gap-3 mb-4">
            <Lock className="text-gray-400 flex-shrink-0 mt-1" size={24} />
            <div>
              <p className="text-gray-900 mb-2">
                この動画はロックされています。
              </p>
              <p className="text-sm text-gray-600">
                Scan to unlock the video!
              </p>
            </div>
          </div>

          <div className="bg-orange-50 border border-orange-200 rounded-2xl p-4">
            <p className="text-sm text-gray-700">
              <span className="font-semibold">Video is locked.</span> Scan product to unlock.
            </p>
            <p className="text-xs text-gray-600 mt-2">
              必要な商品: {requiredProduct}
            </p>
          </div>
        </div>

        {/* ボタン */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 py-3 px-4 bg-white border-2 border-gray-900 text-gray-900 rounded-2xl font-medium hover:bg-gray-50 transition-colors"
          >
            キャンセル
          </button>
          <button
            onClick={handleScanClick}
            className="flex-1 py-3 px-4 bg-gray-900 text-white rounded-2xl font-medium hover:bg-gray-800 transition-colors"
          >
            スキャン画面へ
          </button>
        </div>
      </div>
    </div>
  );
}
