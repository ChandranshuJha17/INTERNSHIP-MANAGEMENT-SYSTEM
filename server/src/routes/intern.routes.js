import express from "express";
import {
  createIntern,
  getAllInterns,
  getInternById,
  updateIntern,
  deleteIntern,
  assignMentor,
  getRejectedInterns,
  issueCertificate,
  getCompletedInterns,
  getCertificateIssuedInterns,
  reassignMentor,
} from "../controllers/intern.controller.js";

import {
  authenticate,
  authorize,
} from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/", authenticate, authorize("HR"), createIntern);

router.get("/", authenticate, authorize("HR"), getAllInterns);

router.get(
  "/rejected",
  authenticate,
  authorize("HR"),
  getRejectedInterns
);

router.get(
  "/completed",
  authenticate,
  authorize("HR"),
  getCompletedInterns
);

router.get(
  "/certificates",
  authenticate,
  authorize("HR"),
  getCertificateIssuedInterns
);

router.get("/:id", authenticate, authorize("HR"), getInternById);

router.put("/:id", authenticate, authorize("HR"), updateIntern);

router.delete("/:id", authenticate, authorize("HR"), deleteIntern);

router.put(
  "/:id/assign",
  authenticate,
  authorize("HR"),
  assignMentor
);

router.put(
  "/:id/reassign",
  authenticate,
  authorize("HR"),
  reassignMentor
);

router.put(
  "/:id/certificate",
  authenticate,
  authorize("HR"),
  issueCertificate
);



export default router;