import Pin from "../models/Pin.js";
import cloudinary from "../config/cloudinary.js";

export async function createPin(req, res) {
  const title =
    typeof req.body?.title === "string" ? req.body.title.trim() : "";
  const description =
    typeof req.body?.description === "string"
      ? req.body.description.trim()
      : "";
  if (
    !title ||
    title.length > 100 ||
    !description ||
    description.length > 600 ||
    !req.file
  )
    return res
      .status(400)
      .json({
        message: "Include a title, description and JPEG, PNG or WebP image.",
      });
  if (
    !process.env.CLOUDINARY_API_KEY ||
    !process.env.CLOUDINARY_API_SECRET ||
    !process.env.CLOUDINARY_CLOUD_NAME
  )
    return res
      .status(503)
      .json({
        message: "Uploads require Cloudinary settings on the API server.",
      });
  try {
    const image = await new Promise((resolve, reject) => {
      const stream = cloudinary.uploader.upload_stream(
        {
          folder: "pinterest_clone_pins",
          resource_type: "image",
          allowed_formats: ["jpg", "jpeg", "png", "webp"],
        },
        (error, result) => (error ? reject(error) : resolve(result.secure_url)),
      );
      stream.on("error", reject);
      stream.end(req.file.buffer);
    });
    const pin = await Pin.create({
      image,
      title,
      description,
      user: req.user._id,
    });
    res.status(201).json(await pin.populate("user", "username profilePic"));
  } catch {
    res
      .status(502)
      .json({ message: "Unable to publish this image. Please try again." });
  }
}
async function list(res, query) {
  try {
    res.json(
      await Pin.find(query)
        .populate("user", "username profilePic")
        .sort({ createdAt: -1 }),
    );
  } catch {
    res.status(500).json({ message: "Could not load pins." });
  }
}
export const getPins = (req, res) => list(res, {});
export function getUserPins(req, res) {
  if (!/^[a-f0-9]{24}$/i.test(req.params.id))
    return res.status(400).json({ message: "Invalid account." });
  return list(res, { user: req.params.id });
}
