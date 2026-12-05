const mongoose = require("mongoose")

async function connectToDB() {
    try
    {   
        await mongoose.connect(process.env.MONGO_URI)
        console.log("connected to database")

    } 
    catch(err) 
    {
        console.log(err, "failed to connect")
    }
}

module.exports = connectToDB