const { registerController, verifyOTPController, sendOTPController, loginController, resetPasswordController, verifyResetPasswordController } = require('../controllers/auth.controller');

const router = require('express').Router();

router.post('/register', registerController);
router.post('/send-otp', sendOTPController);
router.post('/verify-otp', verifyOTPController);
router.post('/resend-otp', sendOTPController);
router.post('/login', loginController);
router.post('/reset-password', resetPasswordController);
router.get('/verify-reset-password/:token/:newPassword', verifyResetPasswordController);

module.exports = router;