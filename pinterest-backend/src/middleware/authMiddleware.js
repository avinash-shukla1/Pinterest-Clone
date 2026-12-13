import jwt from "jsonwebtoken";
import User from "../models/User.js";
export async function protect(req, res, next) {
  const token = req.headers.authorization?.match(/^Bearer (\S+)$/)?.[1];
  if (token) {
    try {
      const { id } = jwt.verify(token, process.env.JWT_SECRET, {
        algorithms: ["HS256"],
      });
      req.user = await User.findById(id).select("username email profilePic");
      if (req.user) return next();
    } catch {
      /* Missing, expired and invalid tokens share one response. */
    }
  }
  res.status(401).json({ message: "Please sign in again." });
}
