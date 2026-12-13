import { randomInt, createHmac } from "node:crypto";
import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const emailOf = (value) =>
  typeof value === "string" &&
  value.length <= 254 &&
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
    ? value.trim().toLowerCase()
    : "";
const localCodes = () =>
  process.env.DEV_OTP === "true" && process.env.NODE_ENV !== "production";
const digest = (email, code) =>
  createHmac("sha256", process.env.JWT_SECRET)
    .update(email + ":" + code)
    .digest("hex");
function session({ _id, username, email, profilePic }) {
  return {
    _id,
    username,
    email,
    profilePic,
    token: jwt.sign({ id: _id }, process.env.JWT_SECRET, { expiresIn: "24h" }),
  };
}
const invalid = (res) =>
  res.status(401).json({ message: "Check your sign-in details." });
const unavailable = (res) =>
  res.status(500).json({ message: "Account service unavailable." });

export async function registerUser(req, res) {
  const { password, username } = req.body || {};
  const email = emailOf(req.body?.email);
  if (
    !email ||
    typeof username !== "string" ||
    !/^[\w.-]{3,32}$/.test(username) ||
    typeof password !== "string" ||
    password.length < 8 ||
    Buffer.byteLength(password) > 72
  )
    return res
      .status(400)
      .json({
        message:
          "Choose a 3–32 character handle and an 8+ character password (up to 72 bytes).",
      });
  try {
    const user = await User.create({
      email,
      username,
      password: await bcrypt.hash(password, 12),
    });
    res.status(201).json(session(user));
  } catch (e) {
    if (e.code === 11000)
      return res
        .status(409)
        .json({ message: "That email or handle is already registered." });
    unavailable(res);
  }
}

export async function login(req, res) {
  const email = emailOf(req.body?.email),
    password = req.body?.password;
  if (!email) return invalid(res);
  try {
    if (
      typeof password === "string" &&
      password.length &&
      Buffer.byteLength(password) <= 72
    ) {
      const user = await User.findOne({ email });
      if (!user || !(await bcrypt.compare(password, user.password)))
        return invalid(res);
      return res.json(session(user));
    }
    if (password !== undefined || !localCodes()) return invalid(res);
    const otp = String(randomInt(100000, 1000000));
    const user = await User.findOneAndUpdate(
      { email },
      {
        $set: {
          otp: digest(email, otp),
          otpExpires: new Date(Date.now() + 600000),
        },
      },
    );
    if (user) console.info("Development-only sign-in code:", otp);
    res.json({ message: "Check the development terminal for a code." });
  } catch {
    unavailable(res);
  }
}

export async function verifyOtp(req, res) {
  const email = emailOf(req.body?.email),
    otp = req.body?.otp;
  if (
    !localCodes() ||
    !email ||
    typeof otp !== "string" ||
    !/^\d{6}$/.test(otp)
  )
    return invalid(res);
  try {
    const user = await User.findOneAndUpdate(
      { email, otp: digest(email, otp), otpExpires: { $gt: new Date() } },
      { $unset: { otp: 1, otpExpires: 1 } },
    );
    if (!user) return invalid(res);
    res.json(session(user));
  } catch {
    unavailable(res);
  }
}

export function getUserProfile(req, res) {
  res.json(req.user);
}
