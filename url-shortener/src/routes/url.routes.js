

const {uploadUrl, health, Redirect, seeUrls} = require("../controllers/url.controller")
const express = require("express")
const router = express.Router()



router.post("/upload-url", uploadUrl)
router.get("/health", health)
router.get("/:shortCode", Redirect)
router.get("/", seeUrls)



module.exports = router