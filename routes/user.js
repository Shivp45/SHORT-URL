const express = require('express');
const { handleUserSignup, handleUserLogin } = require('../controllers/user')

const router = express.Router();

router.post('/', handleUserSignup)  //Because of this code, the user details reach to the backend server and we can create the new user.
router.post('/login', handleUserLogin)    //Because of this code, the user details reach to the backend server and we can help him log in and 
                                            // use the URL shortener service 

module.exports = router;