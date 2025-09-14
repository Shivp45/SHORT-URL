// const { use } = require("react");
const { getUser } = require("../service/auth");


function checkAuthentication(req, res, next)  {    // Authentication. 
    const tokenCookie = req.cookies?.token;
    req.user = null;

    if(!tokenCookie)
        return next();

    const token = tokenCookie;
    const user = getUser(token);      //getUser verifies the token on the basis of the secret key. 
    req.user = user;
    return next();
};


function restrictTo(roles){                      // Authorization.
    return function(req, res, next){
        if(!req.user) return res.redirect("/login");

        if(!roles.includes(req.user.role)) return res.end("Unauthorised");

        return next();
    }
}

// async function restrictToLoggedinUserOnly( req, res, next) {     //"restrictToLoggedinUserOnly" is a midddleware. 
//     const userUid = await req.cookies?.uid;

//     if(!userUid) return res.redirect('/login');

//     const user = getUser(userUid);
//     if(!user) return res.redirect('/login');

//     req.user = user;
//     next();
// };


// function checkAuth(req, res, next) {
//     const userUid = req.headers["authorization"];

//     if (!userUid) {
//         req.user = null;
//         return next();
//     }

//     try {
//         const token = userUid.split("Bearer ")[1];     // "Bearer 5748954fuerh43yt78"
//         const user = getUser(token);  // jwt.verify() is called here
//         req.user = user;   // that is our authentication a cookie based authentication.
//     } catch (err) {
//         console.error("JWT verification failed:", err.message);
//         req.user = null;
//     }

//     return next();
// }

module.exports = {
    checkAuthentication,
    restrictTo,
}