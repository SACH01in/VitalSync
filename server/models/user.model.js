const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema({
    name : {
        type : String,
        required : [true, "Name is required!"],
        minlength : [3, "Name must be at least 3 characters long!"],
        maxlength : [50, "Name must be less than 50 characters long!"]
    },
    password : {
        type : String,
        required : [true, "Password is required!"],
        minlength : [6, "Password must be at least 6 characters long!"],
    },
    email: {
        type: String,
        required: [true, "Email is required!"],
        unique: true,
        match: [/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/, "Please enter a valid email!"]
    },
    mobile: {
        type: Number,
        unique: true, 
        sparse: true, // This allows multiple users to have 'null' mobile numbers
        match: [/^\d{10}$/, "Please enter a valid 10 digit mobile number!"]
    },
    gender : {
        type : String,
        required :  [true, "Gender is required!"],
        enum : ["male","female", "other"]
    },
    isVerified : {
        type : Boolean,
        default : false
    },
    otp : {
        type : Number,
        default : null
    },
    reset_password_token : {
        type : String,
        default : null
    }
},{
    timestamps : true
})


userSchema.pre('save', async function(){
    if(!this.isModified('password')) return ;

    try {
        const salt = await bcrypt.genSalt(10);
        this.password = await bcrypt.hash(this.password, salt);
    } catch (err) {
            console.log("Error while hashing password : ", err?.message , "\n" , err);           
    }
})

userSchema.methods.comparePassword = async function(password){
    try {
        return await bcrypt.compare(password, this.password);
    } catch (err) {
        console.log("Error while comparing password : ", err?.message , "\n" , err);
        throw new Error("Error while comparing password!");
    }
}

const User = mongoose.model("User", userSchema);

module.exports = User;
