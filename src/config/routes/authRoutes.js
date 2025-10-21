const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const { validateRegister, validateLogin } = require('../middleware/validator');


router.post('/register', validateRegister, authController.register);

router.post('/login', validateLogin, authController.login);

router.post('/refresh-token', authController.refreshToken);

router.post('/logout', authController.logout);

module.exports = router;
