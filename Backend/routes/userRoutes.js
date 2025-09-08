import express from 'express';
import requireAdmin from '../middleware/auth.js';
import auth from '../middleware/auth.js';

const router = express.Router();
//Test route
router.get("/welcome", (req, res) => {
    res.send("Welcome to the PhotoShare API Users Routes");
});

router.use(auth);
router.get('/me',requireAdmin, (req, res) => {
    res.json({ user: req.user });
});

export default router;