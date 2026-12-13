import "dotenv/config";
import mongoose from "mongoose";
import app from "./src/app.js";

if (
  !process.env.MONGO_URI ||
  !process.env.JWT_SECRET ||
  process.env.JWT_SECRET.length < 32
) {
  console.error(
    "Set MONGO_URI and a random JWT_SECRET of at least 32 characters.",
  );
  process.exitCode = 1;
} else {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000,
    });
    const port = process.env.PORT || 5000;
    app.listen(port, () => console.log("Pinboard API listening on " + port));
  } catch {
    console.error("Cannot connect to MongoDB. Check MONGO_URI.");
    process.exitCode = 1;
  }
}
