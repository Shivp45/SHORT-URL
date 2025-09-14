const shortid = require("shortid");
const URL = require('../models/url');

async function handleGenerateNewShortURL(req, res) {
    try {
        const shortID = shortid();
        const body = req.body;

        if (!body.url) return res.status(400).json({ error: "URL is required" });

        await URL.create({
            shortId: shortID,
            redirectURL: body.url,
            visitHistory: [],
            createdBy: req.user._id,  //This req.user came from the middleware that we have created. (req.user = user)
        });

        return res.render('home', {
            id: shortID
        })
        
    } catch (err) {
        console.error("Error generating short URL:", err);
        return res.status(500).json({ error: "Internal server error" });
    }
}

async function handleGetAnalytics(req, res) {
    const shortId = req.params.shortId;
    const result = await URL.findOne({ shortId });

    if (!result) {
        return res.status(404).json({ error: "Short URL not found" });
    }

    return res.json({
        totalClicks: result.visitHistory.length,
        analytics: result.visitHistory,
    });
}



module.exports = {
    handleGenerateNewShortURL, handleGetAnalytics
};
