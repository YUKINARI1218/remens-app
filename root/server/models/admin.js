const db = require('../config/db');

class Admin {
    // ランク手動調整：ランク更新と履歴保存を一つのトランザクションで実行 [3, 6]
    static async updateRankWithHistory(userId, newRank) {
        const connection = await db.getConnection();
        try {
            await connection.beginTransaction(); // トランザクション開始

            // 1. ユーザーのランクを更新
            await connection.query(
                'UPDATE users SET rank = ? WHERE id = ?',
                [newRank, userId]
            );

            // 2. 変動履歴を保存（命名規約: _at を使用） [3, 7]
            await connection.query(
                'INSERT INTO rank_history (user_id, rank, changed_at) VALUES (?, ?, NOW())',
                [userId, newRank]
            );

            await connection.commit(); // 両方の成功を確認して確定
        } catch (error) {
            await connection.rollback(); // どちらかが失敗した場合は一律ロールバック [6]
            throw error;
        } finally {
            connection.release();
        }
    }

    // プッシュ通知の配信予約 [5, 8]
    static async createNotification(title, body, scheduled_at) {
        // 物理名定義に基づく: notification_idはAI、is_sentは初期値FALSE [5]
        const sql = 'INSERT INTO notifications (title, body, scheduled_at, is_sent) VALUES (?, ?, ?, FALSE)';
        return await db.execute(sql, [title, body, scheduled_at]);
    }

    // ユーザー情報一覧・検索（管理者用） [4, 9]
    static async getAllUsers() {
        // 大量データ検索時のタイムアウト防止を意識したシンプルな取得 [4]
        const [rows] = await db.execute('SELECT id, name, points, rank FROM users ORDER BY id ASC');
        return rows;
    }
}

module.exports = Admin;