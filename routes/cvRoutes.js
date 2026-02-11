const express = require("express");
const router = express.Router();
const cvController = require("../controllers/cvController");

// Routes using controller functions
router.post("/users", cvController.addUser);
router.get("/users", cvController.getAllUsers);
router.post("/users/:userId/work", cvController.addWork);
router.post("/users/:userId/education", cvController.addEducation);
router.post("/users/:userId/skills", cvController.addSkill);
router.get("/users/:userId", cvController.getUserCV);

module.exports = router;
