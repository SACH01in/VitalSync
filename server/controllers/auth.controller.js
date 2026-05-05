const User = require('../models/user.model');
const { sendMail } = require('../services/mail.service');
const { createToken } = require('../utils/createJWTToken');
const generateOTP = require('../utils/generateOTP');
const jwt = require('jsonwebtoken');

const registerController = async (req, res) => {
    console.log("Register Controller called with body : ", req?.body);
    const { email, password, name, gender} = req.body;
    console.log("Received registration data - Email: ", email, " Name: ", name, " Gender ",gender)

    if(!email || !password || !name || !gender){
        return res.status(400).json({
            status : false,
            message : "Please fill all the required fields!"
        });
    }

    try{
        const existingUser = await User.findOne({ email });
        if(existingUser){
            return res.status(400).json({
                status : false,
                message : "User with this email already exists!"
            });
        }
        const user = new User({ email, password, name, gender });
        await user.save();

        // Generate OTP and send email
        const otp = generateOTP();
        user.otp = otp;
        await user.save();
        await sendMail(email, "OTP", {name : name, otp : otp}, otp);

        res.status(201).json({
            status : true,
            message : "User registered successfully! Please verify your email with the OTP sent to your email address."
        });
    } catch (err) {
        console.log("Error while registering user : ", err?.message , "\n" , err);
        res.status(500).json({
            status : false,
            message : "Error while registering user!"
        });
    }
}

const verifyOTPController = async (req, res) => {
    const { email, otp } = req.body;

    if(!email || !otp){
        return res.status(400).json({
            status : false,
            message : "Please provide email and OTP!"
        });
    }

    try{
        const user = await User.findOne({ email });

        if(!user){
            return res.status(404).json({
                status : false,
                message : "User not found!"
            });
        }

        if(user.otp !== otp){
            return res.status(400).json({
                status : false,
                message : "Invalid OTP!"
            });
        }

        user.isVerified = true;
        user.otp = undefined;
        await user.save();

        res.status(200).json({
            status : true,
            message : "OTP verified successfully!"
        });
    } catch (err) {
        console.log("Error while verifying OTP : ", err?.message , "\n" , err);
        res.status(500).json({
            status : false,
            message : "Error while verifying OTP!"
        });
    }
}
const sendOTPController = async (req, res) => {
    const { email } = req.body;

    if(!email){
        return res.status(400).json({
            status : false,
            message : "Please provide email!"
        });
    }

    try{
        const user = await User.findOne({ email });

        if(!user){
            return res.status(404).json({
                status : false,
                message : "User not found!"
            });
        }

        // Generate OTP and send email
        const otp = generateOTP();
        user.otp = otp;
        await user.save();
        await sendMail(email, "OTP", {name : user.name, otp : otp}, otp);

        res.status(200).json({
            status : true,
            message : "OTP sent successfully!"
        });
    } catch (err) {
        console.log("Error while sending OTP : ", err?.message , "\n" , err);
        res.status(500).json({
            status : false,
            message : "Error while sending OTP!"
        });
    }
}

const loginController = async (req, res) => {
    const { email, password } = req.body;

    if(!email || !password){
        return res.status(400).json({
            status : false,
            message : "Please provide email and password!"
        });
    }

    try{
        const user = await User.findOne({ email });

        if(!user){
            return res.status(404).json({
                status : false,
                message : "User not found!"
            });
        }
        if(!user.isVerified){
            return res.status(400).json({
                status : false,
                message : "Please verify your email before logging in!"
            });
        }
        const isMatch = await user.comparePassword(password);

        if(!isMatch){
            return res.status(400).json({
                status : false,
                message : "Invalid password!"
            });
        }

        // Generate JWT token
        const token = jwt.sign({ id : user._id }, process.env?.JWT_SECRET, { expiresIn : '1d' });

        res.cookie('token', token, {
            httpOnly : true,
            secure : process.env?.NODE_ENV === 'production',
            sameSite : 'strict',
            maxAge : 24 * 60 * 60 * 1000 // 1 day
        });

        res.status(200).json({
            status : true,
            message : "Logged in successfully!",
            token
        });
    } catch (err) {
        console.log("Error while logging in : ", err?.message , "\n" , err);
        res.status(500).json({
            status : false,
            message : "Error while logging in!"
        });
    }
}

const resetPasswordController = async (req, res) => {
    const { email, newPassword } = req.body;

    if(!email || !newPassword){
        return res.status(400).json({
            status : false,
            message : "Please provide email and new password!"
        });
    }

    try{
        const user = await User.findOne({ email });

        if(!user){
            return res.status(404).json({
                status : false,
                message : "User not found!"
            });
        }
        const resetToken = createToken(user, '5m');

        await sendMail(email, "NEW_PASSWORD", {name : user.name, url : `${process.env?.Server_URL}/api/auth/verify-reset-password/${resetToken}/${newPassword}`}, null);

        res.status(200).json({
            status : true,
            message : "Password reset link sent on registered email, please verify!"
        });
    } catch (err) {
        console.log("Error while resetting password : ", err?.message , "\n" , err);
        res.status(500).json({
            status : false,
            message : "Error while resetting password!"
        });
    }
}


const verifyResetPasswordController = async (req, res) => {
    const { token, newPassword } = req.params;

    try {
        const decoded = jwt.verify(token, process.env?.JWT_SECRET);
        const userId = decoded.id;

        const user = await User.findById(userId);

        if (!user) {
            return res.status(404).json({
                status: false,
                message: "Invalid or expired reset token!"
            });
        }

        user.password = newPassword;
        await user.save();

        res.status(200).json({
            status: true,
            message: "Password reset successfully!"
        });
    } catch (err) {
        console.log("Error while verifying reset password : ", err?.message , "\n" , err);
        res.status(500).json({
            status: false,
            message: "Error while verifying reset password!"
        });
    }
};

module.exports = {
    registerController,
    verifyOTPController,
    loginController,
    sendOTPController,
    resetPasswordController,
    verifyResetPasswordController
}