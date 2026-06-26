const User = require('../models/User');

/**
 * ユーザ情報取得 (GET /api/users/:id)
 * ログイン後のプロフィール表示やセッション維持確認に使用
 */
exports.getUser = async (req, res) => {
    try {
        const user = await User.findById(req.params.id);
        
        if (!user) {
            return res.status(404).json({ 
                success: false, 
                code: "NOT_FOUND",
                message: "ユーザーが見つかりません" 
            });
        }

        // ソース指定のレスポンス形式に従い、INT型を保証して返却
        res.status(200).json({
            success: true,
            user: {
                id: parseInt(user.id),
                name: user.name,
                total_points: parseInt(user.total_points),
                rank: user.rank
            }
        });
    } catch (error) {
        // サーバーエラー時は統一フォーマットで返却
        res.status(500).json({ 
            success: false, 
            code: "SERVER_ERROR", 
            message: "予期せぬエラーが発生しました。" 
        });
    }
};

/**
 * ユーザ更新 (PUT /api/users/:id)
 * ユーザ名や目標イベント日の更新を行う
 */
exports.updateUser = async (req, res) => {
    const { name, event_date } = req.body; // 追加命名ルール _date を遵守

    // バリデーション: YYYY-MM-DD形式チェック
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (event_date && !dateRegex.test(event_date)) {
        return res.status(400).json({
            success: false,
            code: "VALIDATION_ERROR",
            errors: [{ 
                field: "event_date", 
                message: "正しい日付形式(YYYY-MM-DD)で入力してください" 
            }]
        });
    }

    try {
        await User.updateProfile(req.params.id, name, event_date);
        res.status(200).json({ success: true });
    } catch (error) {
        res.status(500).json({ 
            success: false, 
            code: "SERVER_ERROR", 
            message: "データの更新に失敗しました。" 
        });
    }
};