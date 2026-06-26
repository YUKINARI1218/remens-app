const db = require('../config/db'); // DB接続設定

// ユーザー情報を取得（ログイン用）
exports.findByUsername = async (username) => {
    // 命名規約: points, streak_daysはINT型として取得されるよう注意 [4, 5]
    const sql = 'SELECT id, name, points, streak_days, event_date FROM users WHERE username = ?';
    const [rows] = await db.execute(sql, [username]);
    return rows[0];
};

// ユーザー情報をIDで取得（プロフィール表示用）
exports.findById = async (id) => {
    const sql = 'SELECT id, name, total_points, rank FROM users WHERE id = ?';
    const [rows] = await db.execute(sql, [id]);
    return rows[0];
};

// ユーザー設定を更新（設定機能用）
exports.updateProfile = async (id, name, event_date) => {
    // 命名規約: event_dateはDATE型 [3, 4]
    const sql = 'UPDATE users SET name = ?, event_date = ? WHERE id = ?';
    return await db.execute(sql, [name, event_date, id]);
};

// 【最重要】ランク更新と履歴保存（管理者機能用・トランザクション）
exports.updateRankWithHistory = async (userId, newRank) => {
    const connection = await db.getConnection();
    try {
        await connection.beginTransaction(); // 同一トランザクション開始 [1, 2, 6]

        // 1. ユーザーのランクを更新
        await connection.query('UPDATE users SET rank = ? WHERE id = ?', [newRank, userId]);

        // 2. 変動履歴を保存（命名規約: _at はDATETIME型） [3, 7]
        await connection.query(
            'INSERT INTO rank_history (user_id, rank, changed_at) VALUES (?, ?, NOW())',
            [userId, newRank]
        );

        await connection.commit(); // 両方成功で確定
    } catch (error) {
        await connection.rollback(); // 失敗時は一律ロールバック [2, 6]
        throw error;
    } finally {
        connection.release();
    }
};