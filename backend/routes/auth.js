const express = require("express");
const router = express.Router();
const multer = require("multer");

const upload = multer(); // memory storage

const { signup, signin } = require("../controllers/authController");

router.post("/signup", upload.none(), signup);
router.post("/signin", upload.none(), signin);

module.exports = router;