const express = require("express");
const path = require('path');
const cookieParser = require('cookie-parser');
const { connectToMongoDB } = require('./connect');
const { checkAuthentication,restrictTo } = require("./middlewares/auth");
const {restrictToLoggedinUserOnly, checkAuth} = require('./middlewares/auth')    
const URL = require('./models/url');
const urlRoute = require('./routes/url')
const staticRoute = require('./routes/staticRouter');
const userRoute = require('./routes/user')

const app = express();

const PORT = 8001;

connectToMongoDB("mongodb://127.0.0.1:27017/short-url")
    .then(() => console.log("MongoDB Connected Successfully"));

app.set("view engine", "ejs");  // Setting the view engine to ejs.
app.set("views", path.resolve("./views"));   //Informing express about where i have stored the ejs files, i.e inside views folder. 

app.use(express.json());    // Middleware 
app.use(express.urlencoded({ extended: false }))    // Middleware to parse the form data. 
app.use(cookieParser());
app.use(checkAuthentication);

// app.get('/test', async (req, res) => {
//     const allUrls = await URL.find({})
//     return res.render('home', {
//         urls: allUrls
//     });
// })

app.use('/url',restrictTo(["NORMAL", "ADMIN"]), urlRoute);    //restrictToLoggedinUserOnly is a middleware.   Also, url starting from "/url" gives the main functionality of the website.
app.use('/', staticRoute);
app.use('/user', userRoute);     // Login SignUp functionality.

app.get('/:shortId', async (req, res) => {
    const shortId = req.params.shortId;

    const entry = await URL.findOneAndUpdate(
        { shortId },
        {
            $push: {
                visitHistory: {
                    timestamp: Date.now(),
                }
            }
        }
    );

    if (!entry) {
        // Optional: redirect to homepage or show 404 page
        return res.status(404).send("Short URL not found");
    }

    res.redirect(entry.redirectURL);
});

app.listen(PORT, () => {
    console.log(`Server started at port ${PORT}`)
});