const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

// ユーザ情報取得: GET /api/users/:id [4]
router.get('/:id', userController.getUser);

// ユーザ更新: PUT /api/users/:id [4, 6]
router.put('/:id', userController.updateUser);

module.exports = router;