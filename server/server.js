const express = require('express');
const app = express();
require('dotenv').config();
const connectToDB = require('./utils/connectToDB');
const { sendMail } = require('./services/mail.service');

// Connect to Database
connectToDB();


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