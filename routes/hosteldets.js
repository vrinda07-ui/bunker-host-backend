import express from "express";
import bcrypt from "bcryptjs";
import multer from "multer";
import path from "path";
import { fileURLToPath } from "url";
import Hostel from "../models/hostel.js"; // make sure model is also ES module

const router = express.Router();

// Fix __dirname for ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// -------------------- Multer setup for photos --------------------
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, path.join(__dirname, "../uploads")),
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });

// -------------------- STEP 1: Owner Info --------------------
router.post("/owner", async (req, res) => {
  try {
    const { fullName, phone, email, address, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);

    const hostel = new Hostel({
      owner: { fullName, phone, email, address, password: hashedPassword }
    });

    await hostel.save();
    res.json({ message: "Owner info saved", hostelId: hostel._id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// -------------------- STEP 2: Hostel Details --------------------
router.post("/details/:id", async (req, res) => {
  try {
    const hostelId = req.params.id;
    const { name, address, city, country, totalBeds, pricePerNight, description, amenities, location } = req.body;

    const hostel = await Hostel.findByIdAndUpdate(
      hostelId,
      { hostel: { name, address, city, country, totalBeds, pricePerNight, description, amenities, location } },
      { new: true }
    );

    res.json({ message: "Hostel details saved", hostel });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// -------------------- STEP 3: Upload Photos --------------------
router.post("/photos/:id", upload.array("photos", 10), async (req, res) => {
  try {
    const hostelId = req.params.id;
    const photoFiles = req.files.map(file => file.filename);

    const hostel = await Hostel.findByIdAndUpdate(
      hostelId,
      { $push: { photos: { $each: photoFiles } } },
      { new: true }
    );

    res.json({ message: "Photos uploaded successfully", hostel });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
