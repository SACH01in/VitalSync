const { registerController, verifyOTPController, sendOTPController, loginController, resetPasswordController, verifyResetPasswordController } = require('../controllers/auth.controller');
const { authenticateToken } = require('../middlewares/auth.middleware');

const router = require('express').Router();

router.post('/register', registerController);
router.post('/send-otp', sendOTPController);
router.post('/verify-otp', verifyOTPController);
router.post('/resend-otp', sendOTPController);
router.post('/login', loginController);
router.post('/reset-password', resetPasswordController);
router.get('/verify-reset-password/:token/:newPassword', verifyResetPasswordController);

// Protected routes
router.get('/profile', authenticateToken, async (req, res) => {
    try {
        res.status(200).json({
            status: true,
            message: 'Profile fetched successfully!',
            user: req.user
        });
    } catch (error) {
        res.status(500).json({
            status: false,
            message: 'Error fetching profile'
        });
    }
});

module.exports = router;