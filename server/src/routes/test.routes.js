import express from "express";
import { authenticate } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.get("/profile", authenticate, (req, res) => {
  res.json({
    success: true,
    user: req.user,
  });
});

export default router;