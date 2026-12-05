const { Router } = require ('express')
const authController = require ("../controllers/auth.controller")

const authRouter = Router()

/**
 * @route POST /api/auth/regsiter
 * @description Registers a new user
 * @access Public
 */
authRouter.post("/register", authController.registerUserController  )
//now we create a controllers folder for all Auth related controllers

module.exports = authRouter 