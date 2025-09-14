//const sessionIdToUserMap = new Map();    // Basically its a hash map. USed to maintain a state in statefull authentication. 
const jwt = require('jsonwebtoken')
const secret = "$Shivraj$123@$$"

function setUser(user) {       // Creating a token for the user.
    return jwt.sign(
    {
       _id: user._id,           // These two lines are the payload.
       email: user.email,
       role: user.role, 
    }, 
    secret)   // Secret is the secret key that a server will have for that particular Token. 
}

function getUser(token) {    // We will take the token back.
    if (!token) return null;
    try{
        return jwt.verify(token, secret);     // and verify it with the secret key. 
    }
    catch(error){
        return null;
    } 
    
}

module.exports = {
    setUser,
    getUser,
}