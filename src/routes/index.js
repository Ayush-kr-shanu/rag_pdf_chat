const express = require('express');
const multer = require("multer");
const { pdfController, chatController } = require("../controller");

const router = express.Router();

const upload = multer({
  dest: "src/uploads/pdfs",
});

router.post(
  "/upload",
  upload.single("pdf"),
  pdfController.uploadPdf
);

router.post(
  "/chat",
  chatController.chat
);

module.exports = router;