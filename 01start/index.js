require('dotenv').config() // We are using dotenv package to load environment variables from a .env file into process.env
const express = require ('express') 
// we are importing express here, we can import it like "import express from 'express'" too

const app = express() // We create an Express application instance and store it in a variable called app (we can create multiple instances if needed)
const port = process.env.PORT // We define the port number where our server will listen for requests

// We define a route here: 
// - "/" is the root route path
// - req is the request object (contains client request data)
// - res is the response object (used to send responses back to client)
//app.get is used to define a GET route handler for HTTP GET request, meaning we get the data from the server

app.get("/",(req,res)=>{
    res.send("Welcome to the start of express")
}) 

app.get("/cooldeep",(req,res)=>{
    res.send("Cooldeep arent you excited")
})

app.listen(port,()=>{
    console.log(`your first server is starting on port ${port}`)
})

//app.listen is used to start the server on the defined port
