import express from "express";
import cors from "cors";
import { rateLimit } from "express-rate-limit";
import authRoutes from "./routes/authRoutes.js";
import pinRoutes from "./routes/pinRoutes.js";

const app = express();
app.disable("x-powered-by");
app.use(cors({ origin: process.env.CLIENT_ORIGIN || "http://localhost:5173" }));
app.use(express.json({ limit: "16kb" }));
app.get("/", (req, res) => res.json({ status: "ok" }));
app.use(
  "/api/auth",
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 25,
    skip: (req) => req.method === "GET",
    message: { message: "Too many attempts. Try again later." },
  }),
  authRoutes,
);
app.use("/api/pins", pinRoutes);
app.use((error, req, res, next) => {
  if (res.headersSent) return next(error);
  if (error.code === "LIMIT_FILE_SIZE")
    return res.status(413).json({ message: "Choose an image under 5 MB." });
  res.status(400).json({ message: "Check the request and image format." });
});
export default app;
