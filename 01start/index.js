require('dotenv').config() // We are using dotenv package to load environment variables from a .env file into process.env
const express = require ('express') 
// we are importing express here, we can import it like "import express from 'express'" too

const app = express() // We create an Express application instance and store it in a variable called app (we can create multiple instances if needed)
const port = process.env.PORT // We define the port number where our server will listen for requests

const gitdata = {
  "login": "Kul-deep-7",
  "id": 87889026,
  "node_id": "MDQ6VXNlcjg3ODg5MDI2",
  "avatar_url": "https://avatars.githubusercontent.com/u/87889026?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/Kul-deep-7",
  "html_url": "https://github.com/Kul-deep-7",
  "followers_url": "https://api.github.com/users/Kul-deep-7/followers",
  "following_url": "https://api.github.com/users/Kul-deep-7/following{/other_user}",
  "gists_url": "https://api.github.com/users/Kul-deep-7/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/Kul-deep-7/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/Kul-deep-7/subscriptions",
  "organizations_url": "https://api.github.com/users/Kul-deep-7/orgs",
  "repos_url": "https://api.github.com/users/Kul-deep-7/repos",
  "events_url": "https://api.github.com/users/Kul-deep-7/events{/privacy}",
  "received_events_url": "https://api.github.com/users/Kul-deep-7/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": null,
  "company": null,
  "blog": "",
  "location": null,
  "email": null,
  "hireable": null,
  "bio": null,
  "twitter_username": null,
  "public_repos": 9,
  "public_gists": 0,
  "followers": 0,
  "following": 1,
  "created_at": "2021-07-24T05:01:01Z",
  "updated_at": "2025-10-02T06:02:24Z"
}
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

app.get('/github',(req,res)=>{
    res.json(gitdata.login)
})

app.listen(port,()=>{
    console.log(`your first server is starting on port ${port}`)
})

//app.listen is used to start the server on the defined port
