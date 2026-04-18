import Pin from "../models/Pin.js";
import cloudinary from "../config/cloudinary.js";
import streamifier from "streamifier";

// Heler function to upload buffer to Cloudinary
const uploadToCloudinary = (buffer) => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      { folder: "pinterest_clone_pins" },
      (error, result) => {
        if (result) {
          resolve(result);
        } else {
          reject(error);
        }
      }
    );
    streamifier.createReadStream(buffer).pipe(uploadStream);
  });
};

// @desc    Create a new pin
// @route   POST /api/pins
// @access  Private
export const createPin = async (req, res) => {
  try {
    const { title, description } = req.body;

    if (!req.file) {
      return res.status(400).json({ message: "An image file is required" });
    }

    // Upload image to Cloudinary
    const cloudinaryResult = await uploadToCloudinary(req.file.buffer);

    // Create Pin in database
    const pin = await Pin.create({
      image: cloudinaryResult.secure_url,
      title,
      description,
      user: req.user._id,
    });

    res.status(201).json(pin);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all pins (Feed)
// @route   GET /api/pins
// @access  Public
export const getPins = async (req, res) => {
  try {
    // Populate user to get username and profilePic
    const pins = await Pin.find()
      .populate("user", "username profilePic")
      .sort({ createdAt: -1 });
    
    res.json(pins);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user's pins
// @route   GET /api/pins/user/:id
// @access  Public
export const getUserPins = async (req, res) => {
  try {
    const pins = await Pin.find({ user: req.params.id })
      .populate("user", "username profilePic")
      .sort({ createdAt: -1 });

    res.json(pins);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
