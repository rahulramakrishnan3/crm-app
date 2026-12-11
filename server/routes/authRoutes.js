const express = require('express');
const { register, login, getMe, logout } = require('../controllers/UserController');
const { protect } = require('../middleware/Auth');
const { validateRegistration, validateLogin } = require('../middleware/validate');

const router = express.Router();

router.post('/register', validateRegistration, register);
router.post('/login', validateLogin, login);
router.get('/me', protect, getMe);
router.get('/logout', protect, logout);

module.exports = router;