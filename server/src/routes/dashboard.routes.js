import express from "express";

import {
  authenticate,
  authorize,
} from "../middlewares/auth.middleware.js";

import { getDashboardStats } from "../controllers/dashboard.controller.js";

const router = express.Router();

router.get(
  "/",
  authenticate,
  authorize("HR"),
  getDashboardStats
);

export default router;