const express = require("express");

const router = express.Router();

const auth =
require("../middleware/auth");

const authorize =
require("../middleware/authorize");

const controller =
require("../controllers/materialController");

router.get(
  "/",
  auth,
  controller.getMaterials
);

router.post(
  "/",
  auth,
  authorize(["ADMIN","MANAGER"]),
  controller.createMaterial
);

router.delete(
  "/:id",
  auth,
  authorize(["ADMIN"]),
  controller.deleteMaterial
);

module.exports = router;