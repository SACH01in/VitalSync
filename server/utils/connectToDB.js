const mongoose = require('mongoose');

const connectToDB = async () =>{
    await mongoose.connect(process.env?.MONGO_URI).then(() =>{
        console.log("connected to DB...")
    }).catch((err) => {
        console.log("Error while connecting to Database : ", err?.message , "\n" , err);
})
}

module.exports = connectToDB;