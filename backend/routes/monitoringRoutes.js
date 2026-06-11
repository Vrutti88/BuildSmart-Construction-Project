const express =
require("express");

const router =
express.Router();

const auth =
require("../middleware/auth");

const controller =
require("../controllers/monitoringController");

router.get(
  "/",
  auth,
  controller.getMonitoring
);

module.exports =
router;