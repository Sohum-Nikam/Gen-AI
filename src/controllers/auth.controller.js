//auth.controller.js file is used to handle all auth related controllers
//controllers are the code that handle the business logic of the application
//we create a controllers folder for all Auth related controllers

const userModel = require("../models/user.model")

/** 
 * @route POST /api/auth/register
 * @description registers a new user, expects username, email and password
 * @access Public 
 */
async function registerUserController(req, res) {
    const {username, email, password} = req.body
    if(!username || !email || !password) {
        return res.status(400).json({
            "message": "please provide username, email and password "
        })
    }

    const isUserAlreadyExists = await userModel.findOne({
        //now we use an operator here
        //$or is used when we want to check for multiple conditions.  
        $or: [{ username }, { email }],
    })

    if(userAlreadyExists){
        return res.status(400).json({
            "message": "User already registered"
        }) 
    }
}

//exports an empty object 
module.exports = {
    registerUserController, 
}