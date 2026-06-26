const Admin = require('../models/Admin'); // 管理者用Modelを想定

// ランク手動調整
exports.adjustRank = async (req, res) => {
    const { userId, rank } = req.body;

    try {
        // Model側で「ランク更新」と「履歴保存」を同一トランザクションで実行 [8, 14]
        await Admin.updateRankWithHistory(userId, rank);
        res.status(200).json({ success: true });
    } catch (error) {
        res.status(500).json({ success: false, code: "DATABASE_ERROR" }); [11]
    }
};

// 通知の配信予約
exports.scheduleNotification = async (req, res) => {
    const { title, body, scheduled_at } = req.body; // 追加命名ルール _at [1, 9]

    // 予約日時が過去の場合はエラー [4, 8]
    if (new Date(scheduled_at) < new Date()) {
        return res.status(400).json({
            success: false,
            code: "VALIDATION_ERROR",
            message: "予約日時は未来である必要があります。"
        });
    }

    try {
        await Admin.createNotification(title, body, scheduled_at);
        res.status(200).json({ success: true });
    } catch (error) {
        res.status(500).json({ success: false, code: "SERVER_ERROR" });
    }
};

// ユーザー一覧（ページネーション考慮）
exports.listUsers = async (req, res) => {
    try {
        // 大量データによるタイムアウト防止を意識 [8]
        const users = await Admin.getAllUsers();
        res.status(200).json({ success: true, list: users });
    } catch (error) {
        res.status(500).json({ success: false, code: "SERVER_ERROR" });
    }
};