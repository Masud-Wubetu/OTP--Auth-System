require('dotenv').config();
const express = require('express');
const session = require('express-session');
const path = require('path');
const nodemailer = require('nodemailer');
const expressLayouts = require('express-ejs-layouts');

//Express instance
const app = express();

//Middlewares
app.use(express.json()) //passing json data
app.use(express.urlencoded({ extended: true })) //pass data from a form
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false } // set to true in production with HTTPS
}))

// View engine setup
app.use(expressLayouts);
app.set("view engine", "ejs");
app.set("layout", "layout");

//Routes
//!Homepage route
app.get('/', (req, res) => {
    res.render('index', { title: "Home- OTP Auth System" });
})

//!How it works route
app.get('/how-it-works', (req, res) => {
    res.render('how-it-works', { title: "How it works- OTP Auth System" });
})

//!Login route
app.get('/login', (req, res) => {
    res.render('login', { title: "login- OTP Auth System" });
})

// Start the server
const PORT = process.env.PORT || 4000;
app.listen(PORT, console.log(`Server is running on PORT ${PORT}`))
