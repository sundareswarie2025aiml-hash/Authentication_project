const express = require("express");
const router = express.Router();

const { register_user, login_user } = require("../controllers/auth.controller");

router.post("/register", register_user);
router.post("/login", login_user);

module.exports = router;