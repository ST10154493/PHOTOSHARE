import express from 'express';

const router = express.Router();

//Test route
router.get("/welcome", (req, res) => {
    res.send("Welcome to the PhotoShare API Photos Routes");
});

export default router;