import express from 'express';
import cors from 'cors';
import mysql from 'mysql2/promise';
import bcrypt from 'bcrypt';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 4000;
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || 'http://localhost:5173';

app.use(
  cors({
    origin: CLIENT_ORIGIN,
    credentials: true,
  })
);
app.use(express.json());

const pool = mysql.createPool({
  host: process.env.DB_HOST || 'localhost',
  user: process.env.DB_USER || 'root',
  password: process.env.DB_PASSWORD || '',
  database: process.env.DB_NAME || 'remens_db',
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// --- 1. 動画一覧取得API ---
app.get('/api/learning-contents', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT content_id, product_id, title, video_url, view_points FROM learning_contents WHERE deleted_at IS NULL'
    );
    res.json(rows);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'コンテンツ取得エラー' });
  }
});

// --- 2. QRコードスキャン実行API ---
app.post('/api/scan', async (req, res) => {
  const connection = await pool.getConnection();
  try {
    const { user_id, qr_code_hash } = req.body;

    await connection.beginTransaction();

    // 商品の特定
    const [products] = await connection.query(
      'SELECT product_id, product_name, scan_points FROM products WHERE qr_code_hash = ? AND deleted_at IS NULL',
      [qr_code_hash]
    );

    if (products.length === 0) {
      return res.status(404).json({ error: '無効なQRコードです。' });
    }

    const product = products[0];

    // 本日の二重スキャンチェック（同じ商品を1日に2回スキャンしてもポイントは1回だけ）
    const [existingLogs] = await connection.query(
      'SELECT * FROM habit_logs WHERE user_id = ? AND product_id = ? AND scan_date = CURDATE()',
      [user_id, product.product_id]
    );

    if (existingLogs.length > 0) {
      return res
        .status(400)
        .json({ error: '本日のスキャンは既に完了しています。' });
    }

    // 1. habit_logs に記録
    await connection.query(
      'INSERT INTO habit_logs (user_id, product_id, scan_date, is_achieved) VALUES (?, ?, CURDATE(), TRUE)',
      [user_id, product.product_id]
    );

    // 2. users のポイントを更新
    await connection.query(
      'UPDATE users SET total_points = total_points + ? WHERE user_id = ?',
      [product.scan_points, user_id]
    );

    // 3. point_transactions に記録
    await connection.query(
      'INSERT INTO point_transactions (user_id, amount, transaction_type, created_at) VALUES (?, ?, "scan", NOW())',
      [user_id, product.scan_points]
    );

    await connection.commit();
    res.status(200).json({
      success: true,
      product_name: product.product_name,
      earned_points: product.scan_points,
    });
  } catch (error) {
    await connection.rollback();
    console.error(error);
    res.status(500).json({ error: 'スキャン処理エラー' });
  } finally {
    connection.release();
  }
});

// --- 3. 動画視聴完了（ポイント付与）API ---
app.post('/api/video-view-logs', async (req, res) => {
  const connection = await pool.getConnection();
  try {
    const { user_id, content_id } = req.body;

    await connection.beginTransaction();

    // 動画情報の取得（ポイント確認用）
    const [contents] = await connection.query(
      'SELECT view_points FROM learning_contents WHERE content_id = ?',
      [content_id]
    );

    if (contents.length === 0)
      return res.status(404).json({ error: '動画が見つかりません' });

    // 視聴ログの保存
    await connection.query(
      'INSERT INTO video_view_logs (user_id, content_id, viewed_at) VALUES (?, ?, NOW())',
      [user_id, content_id]
    );

    // ポイント加算
    await connection.query(
      'UPDATE users SET total_points = total_points + ? WHERE user_id = ?',
      [contents[0].view_points, user_id]
    );

    // ポイント履歴
    await connection.query(
      'INSERT INTO point_transactions (user_id, amount, transaction_type, created_at) VALUES (?, ?, "video", NOW())',
      [user_id, contents[0].view_points]
    );

    await connection.commit();
    res
      .status(201)
      .json({ success: true, earned_points: contents[0].view_points });
  } catch (error) {
    await connection.rollback();
    console.error(error);
    res.status(500).json({ error: 'ログ登録エラー' });
  } finally {
    connection.release();
  }
});

app.listen(PORT, () => {
  console.log(`Backend server is running on http://localhost:${PORT}`);
});
