import express from "express";
import cors from "cors";
import adminRoutes from "./routes/admin.routes.js"; // other admin stuff
import authRoutes from "./routes/auth.routes.js";
import { publicRouter, adminRouter } from "./routes/notice.routes.js"; // include adminRouter

const app = express();

// middlewares
app.use(cors());
app.use(express.json());

// health check
app.get("/", (req, res) => {
  res.send("Backend is running");
});

// Admin routes (other admin routes)
app.use("/admin", adminRoutes);
app.use("/login", authRoutes);

// Public GET route for notices
app.use("/notice", publicRouter); // GET /notice

// Admin notice routes
app.use("/admin/notice", adminRouter);
// Now the paths are:
// POST /admin/notice       -> add notice
// POST /admin/notice/:id   -> update notice
// DELETE /admin/notice/:id -> delete notice

// Global error handler
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

export default app;
