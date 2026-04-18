import express from "express";
import cors from "cors";
import authRoutes from "./routes/authRoutes.js";
import pinRoutes from "./routes/pinRoutes.js";

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// Main Routes
app.use("/api/auth", authRoutes);
app.use("/api/pins", pinRoutes);

// test route
app.get("/", (req, res) => {
  res.send("API is running...");
});

export default app;
