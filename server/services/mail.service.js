const getEmailTemplate = require('../utils/getEmailTemplate');
const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.Email_Service,
        pass: process.env.Email_App_Password,
        },
    });

const sendMail = async (to, mailFor, data, otp = null) => {
    try {
        const { html, subject } = getEmailTemplate(mailFor, data);

        const mailOptions = {
            from: process.env.Email_Service,
            to,
            subject,
            html,
        };

        await transporter.sendMail(mailOptions);
    } catch (error){
        console.error('error while sending mail : ', error?.message, "\n", error);
        throw new Error('Error while sending mail');
    }
}


module.exports = {
    sendMail,
}