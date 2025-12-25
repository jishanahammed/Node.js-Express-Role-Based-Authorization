const express = require("express");
const verifyToken = require("../middlewares/authMiddleware");
const authorizeRoles = require("../middlewares/roleMiddleware");
const router = express.Router();


//only for addmin
router.get("/admin", verifyToken, authorizeRoles("admin"), (req, res) => {
    res.status(200).json({ meassage: "Welcome Admin" })
})

//both manager and addmin can access this router
router.get("/manager", verifyToken, authorizeRoles("admin", "manager"), (req, res) => {
    res.status(200).json({ meassage: "Welcome manager" })
})

//all can access this router
router.get("/user", verifyToken, authorizeRoles("admin", "manager", "user"), (req, res) => {
    res.status(200).json({ meassage: "Welcome user" })
})


module.exports = router;