const express = require('express');
const router = express.Router();
const adminController = require('../controllers/adminController');

// ランク手動調整: POST /api/admin/ranks [7, 8]
router.post('/ranks', adminController.adjustRank);

// 通知の配信予約: POST /api/admin/notifications [4, 9]
router.post('/notifications', adminController.scheduleNotification);

// ユーザー情報一覧・検索: GET /api/admin/users [10]
router.get('/users', adminController.listUsers);

module.exports = router;