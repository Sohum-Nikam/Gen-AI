const mongoose = require ('mongoose')

const userSchema = new mongoose.Schema(
    {
        username:{
            type: String,
            require: true,
            lowercase: true,
            unique: [true, "username already taken"]
        },
        
        email: {
            type: String,
            unique: [true, "account already registered with this email address"],
            required: true,
        },

        password: {
            type: String,
            required: true,
        }
    }
)

const userModel = mongoose.model("users", userSchema)

module.exports = userModel