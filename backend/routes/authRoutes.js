const express = require("express");
const router = express.Router();

const {
  registerCustomer,
  loginCustomer,
  updateCustomerProfile,
} = require("../controllers/authController");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/register", registerCustomer);
router.post("/login", loginCustomer);
router.put("/profile", authMiddleware, updateCustomerProfile);

module.exports = router;
