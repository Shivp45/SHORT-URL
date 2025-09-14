const URL = require('../models/url');
const User = require('../models/user');
const { v4: uuidv4 } = require('uuid');
const {setUser} = require('../service/auth')


async function handleUserSignup(req, res) {
    const { name, email, password } = req.body;
    await User.create({
        name,
        email,
        password,
    });
    //return res.render('home');
    return res.redirect("/");
}

async function handleUserLogin(req, res) {
    const { email, password } = req.body;
    const user = await User.findOne({ email, password })
    if (!user) return res.render("login", {                 //For some reason this line of code is throwing some error, hence commented.
        error: " Incorrect Email OR Password "
    })
    // return res.render('home');

    // const sessionId = uuidv4();     // Now we have to store the sessionId with this user object... ( Don't know which object ) 
                                        //for that we are creating a service named auth.js 
    const token = setUser(user);
    res.cookie("token", token); 
    return res.redirect('/');
}

module.exports = {
    handleUserSignup,
    handleUserLogin
}