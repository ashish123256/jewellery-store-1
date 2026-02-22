// storeOwner authentication routes

const express = require("express");

const router = express.Router();

const {LoginStoreOwner, LogoutStoreOwner, registerStoreOner }  = require("../controllers/auth.controller.js");

// register store owner
router.post("/register", registerStoreOner);

// login store owner
router.post("/login", LoginStoreOwner);

// logout store owner
router.post("/logout", LogoutStoreOwner);

module.exports = router;