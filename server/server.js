const express = require('express');
const app = express();
require('dotenv').config();
const connectToDB = require('./utils/connectToDB');
const cookiesParser = require('cookie-parser');
const cors = require('cors');
const { sendMail } = require('./services/mail.service');

const authRoute = require('./routes/auth.route')

// Connect to Database
connectToDB();

app.use(express.json());
app.use(cookiesParser());
app.use(cors({
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    credentials: true
}));
app.use(express.urlencoded({ extended: true }));


app.use('/api/auth', authRoute);

/**
 * @description - This is the root route of the server, it will return a message with the server URL and a status of true.
 * @route GET /
 * @access Public
 * @returns {Object} - An object containing the status and message.
 */
app.get('/', async (req, res) => {
    console.log("No errors till now - Working better!");
    res.status(200).json({
        status : true,
        message : `Server is running at ${process.env?.Server_URL}`
    });
})



app.listen(process.env?.PORT || 3002, () => {
    console.log(`Server is running at ${process.env?.Server_URL}`);
})