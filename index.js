// Create a web server to listen for incoming request
// Use express.js to enable it

// using type = express
// const express = require("express")

// using type = module
import express from "express";
import os from "os";
import cors from "cors";                /* cors - to prevent CSRF:cross-site request forgery */

const PORT = "8888";                  /* create custom port the app listen to */
const HOST = "127.0.0.1";           /* domain(ip address) 127.0.0.1 === localhost */
const OS = os;                      /* logging the platform running the server */
const ENV = "DEV";                  /*  set the mode of developmentof this project (this is not .env, DEV,UAT,PROD) */

const app = express();              /* invoke express library to be consumed to run web server */
app.use(cors());
app.use(express.json());

// create endpoint that this application listen to
// Listen to a GET request
app.get("/", (req, res) => {
    res.statuscode = 200;
    const msg = "Hello FSD Learner. Running Node.js";
    res.send(msg);
});

app.get("/", (req, res) => {
    res.statuscode = 200;
    const msg = "About this website";
    res.send(msg);
});

// 
app.post("/login", (req, res) => {

    const pseudoUsername = "user1";
    const pseudoPassword = "pwd";
    const { username, password } = req.body;

    //     console.log("received username:",username);
    //  console.log("received password:",password);

    if (username === pseudoUsername && password === pseudoPassword)
        return res.status(200).send({ msg: "You have logged in successfully" });

    return res.status(403).send({ msg: "Permission denied. Please try again." });

});

// set up the app to listen via PORT & HOST
app.listen(PORT, HOST);
console.log(`Running service on: ${HOST}:${PORT} on os ${OS.platform()}`)

