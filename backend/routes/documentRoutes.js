const express = require("express");

const router = express.Router();

const auth =
require("../middleware/auth");

const authorize =
require("../middleware/authorize");

const upload =
require("../middleware/upload");

const controller =
require("../controllers/documentController");

router.get(
  "/",
  auth,
  controller.getDocuments
);

router.post(
  "/",
  auth,
  upload.single("file"),
  controller.uploadDocument
);

router.delete(
  "/:id",
  auth,
  authorize(["ADMIN"]),
  controller.deleteDocument
);

module.exports = router;