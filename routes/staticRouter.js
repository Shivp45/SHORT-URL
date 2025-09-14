const express = require('express');           // This File consists of the code that renders a particular page like signUp page, Home page
                                              //  and also the Login page on the corresponding URL.  
const URL = require('../models/url');
const router = express.Router();
const { restrictTo } = require("../middlewares/auth");

router.get("/admins/urls", restrictTo(["ADMIN"]), async(req, res) => {
    const allUrls = await URL.find({})    // Renders all the urls created by all the users visited till now. 
    return res.render('home', {
         urls: allUrls
    })
});

router.get('/', restrictTo(["NORMAL", "ADMIN"]), async (req, res) => {        // restrictTo(["NORMAL"])   is the inline Middleware.
    // if (!req.user) return res.redirect('/login');
    const allUrls = await URL.find({createdBy: req.user._id})    // Renders only those URLs that are created by the User itself.
    return res.render('home', {
         urls: allUrls
    })
});

router.get('/signup', (req, res) => {   //Because of this code, the signup page is visible/available to the user on the URL '/signup'.
    return res.render('signup');
})

router.get('/login', (req, res) => {   //Because of this code, the Login page is visible/available to the user on the URL '/login'.
    return res.render('login');
})

module.exports = router;