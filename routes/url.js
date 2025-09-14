const express = require("express");
const {handleGenerateNewShortURL} = require('../controllers/url')
const {handleGetAnalytics} = require('../controllers/url')
const router = express.Router();

router.post('/', handleGenerateNewShortURL );    // When you hit at '/' it will be read as '/url'.
router.get("/analytics/:shortId", handleGetAnalytics);  //similarly, here it will be considered as '/url/analytics/:shortId'

module.exports = router; 