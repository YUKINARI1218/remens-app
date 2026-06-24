import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
// ※ファイルのパス（場所）はご自身の環境に合わせて調整してください
import MobileScan from './app/components/MobileScan';
import MobileVideos from './app/components/MobileVideos';
import MobileVideoPlayer from './app/components/MobileVideoPlayer';

import './styles/index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        {/* スキャン画面 */}
        <Route path="/mobile/scan" element={<MobileScan />} />
        {/* 動画一覧画面 */}
        <Route path="/mobile/videos" element={<MobileVideos />} />
        {/* 動画再生画面（:idでどの動画かを受け取る） */}
        <Route path="/mobile/videos/:id" element={<MobileVideoPlayer />} />

        {/* とりあえず今は、ルート(/)にアクセスしたら動画一覧に飛ばす */}
        <Route path="*" element={<Navigate to="/mobile/videos" />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
