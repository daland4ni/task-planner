const express = require('express');
const { protect } = require('../middleware/authMiddleware');
const router = express.Router();

const { registerUser, loginUser } = require('../controllers/authController');

router.get("/profile", protect, (req, res) => {
    res.status(200).json({ message: "User profile accessed", userId: req.user });
});
router.post("/register", registerUser);
router.post("/login", loginUser);

module.exports = router;