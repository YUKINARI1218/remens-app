const User = require('../models/User'); // Modelを読み込む

exports.login = async (req, res) => {
    const { username, password } = req.body;
    try {
        // 直接SQLを書かず、Modelの関数を呼び出す
        const user = await User.findByUsername(username);

        if (user && user.password === password) {
            res.status(200).json({
                success: true,
                user: {
                    id: user.id,             // INT
                    name: user.name,
                    points: user.points,     // INT
                    streak_days: user.streak_days,
                    event_date: user.event_date // YYYY-MM-DD [8]
                }
            });
        } else {
            res.status(401).json({ success: false, code: "AUTH_FAILED" }); // [8, 9]
        }
    } catch (error) {
        res.status(500).json({ success: false, code: "SERVER_ERROR" }); // [10]
    }
};