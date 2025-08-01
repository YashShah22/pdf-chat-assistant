const express = require("express");
const router = express.Router();
const multer = require("multer");
const upload = multer({ dest: "uploads/" });
const chatController = require("../controllers/chatController");

router.post("/upload", upload.single("pdf"), chatController.uploadPDF);
router.post("/ask", chatController.askQuestion);

module.exports = router;