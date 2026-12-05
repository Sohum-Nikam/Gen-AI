//major use of app.js file is to initiate the server and routes

const express = require ("express")

const app = express()
 
//middleware is used here to transfer data from client to server to server to client
app.use(express.json())

/* require all the routes here */
const authRouter = require("./routes/auth.routes")

//we use "/api" as a prefix for all auth routes to avoid collisions with other routes later
//using all the routes here
app.use("/api/auth",authRouter)

module.exports = app

