const express = require('express');
const app = express();
require('dotenv').config();
const connectToDB = require('./utils/connectToDB');

// Connect to Database
connectToDB();


app.get('/',(req, res) => {
    console.log("No errors till now - Working better!");
    res.status(200).json({
        status : true,
        message : `Server is running at ${process.env?.Server_URL}`
    });
})

app.listen(process.env?.PORT || 3002, () => {
    console.log(`Server is running at ${process.env?.Server_URL}`);
})