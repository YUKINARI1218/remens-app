import React, { useState } from 'react';
import { Scanner, IDetectedBarcode } from '@yudiel/react-qr-scanner';

const QrScanPage = () => {
  // 読み取ったQRコードのデータを保存する「箱（State）」
  const [scannedData, setScannedData] = useState<string>('');

  // QRコードを読み取った瞬間に実行される処理
  const handleScan = (detectedCodes: IDetectedBarcode[]) => {
    if (detectedCodes && detectedCodes.length > 0) {
      // 読み取った文字列を箱に保存する
      const data = detectedCodes[0].rawValue;
      setScannedData(data);
      console.log('読み取り成功！:', data);

      // TODO: ここで後日、API（/api/scan）にデータを送る処理を書きます！
    }
  };

  return (
    <div
      style={{
        maxWidth: '400px',
        margin: '0 auto',
        padding: '20px',
        textAlign: 'center',
        color: '#fff',
      }}
    >
      <h2>商品のQRをスキャン</h2>
      <p>枠内にQRコードを合わせてください</p>

      {/* ここがカメラを起動する魔法のコンポーネント */}
      <div
        style={{
          borderRadius: '12px',
          overflow: 'hidden',
          marginBottom: '20px',
        }}
      >
        <Scanner
          onScan={handleScan}
          onError={(error) => console.error('カメラエラー:', error)}
        />
      </div>

      {/* 読み取り結果を画面に表示する部分 */}
      {scannedData && (
        <div
          style={{
            padding: '15px',
            backgroundColor: '#1e293b',
            borderRadius: '8px',
          }}
        >
          <p style={{ margin: 0, fontWeight: 'bold', color: '#38bdf8' }}>
            読み取ったデータ：
          </p>
          <p style={{ margin: '5px 0 0 0', wordBreak: 'break-all' }}>
            {scannedData}
          </p>
        </div>
      )}
    </div>
  );
};

export default QrScanPage;
