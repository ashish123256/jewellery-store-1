// bill routes

const express=  require("express");

const router = express.Router();

const  {createBill, viewBill, editBill   } = require("../controllers/createBill.controller.js");

const {verifyToken} = require("../middleware/auth.middleware.js")

// apply verifyToken middleware to protect bill routes
router.use(verifyToken);

// create bill

router.post("/create-bill", createBill);

// edit bill

router.put("/edit-bill/:id", editBill);

// view bill
router.get("/view-bill/:id", viewBill);

module.exports = router;
