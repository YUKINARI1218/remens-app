const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// ログイン: POST /api/login [4, 5]
router.post('/login', authController.login);

// ログアウト: POST /api/logout [4]
router.post('/logout', authController.logout);

module.exports = router;