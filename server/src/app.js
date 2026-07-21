import express from "express";
import cors from "cors";

import authRoutes from "./routes/auth.routes.js";
import internRoutes from "./routes/intern.routes.js";
import mentorRoutes from "./routes/mentor.routes.js";
import dashboardRoutes from "./routes/dashboard.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/interns", internRoutes);
app.use("/api/mentor", mentorRoutes);
app.use("/api/dashboard", dashboardRoutes);

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Internship Management API Running 🚀",
  });
});

export default app;