import express from "express";

import {
  authenticate,
  authorize,
} from "../middlewares/auth.middleware.js";

import {
  getAssignedInterns,
  acceptIntern,
  rejectIntern,
  completeIntern,
} from "../controllers/mentor.controller.js";

const router = express.Router();

router.get(
  "/interns",
  authenticate,
  authorize("MENTOR"),
  getAssignedInterns
);

router.put(
  "/interns/:id/accept",
  authenticate,
  authorize("MENTOR"),
  acceptIntern
);

router.put(
  "/interns/:id/reject",
  authenticate,
  authorize("MENTOR"),
  rejectIntern
);

router.put(
  "/interns/:id/complete",
  authenticate,
  authorize("MENTOR"),
  completeIntern
);

export default router;