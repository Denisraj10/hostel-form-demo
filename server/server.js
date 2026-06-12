const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// MongoDB Connection
const MONGO_URI =
  "mongodb+srv://rajdenis80_db_user:dbdenis@hostel-form.lmsvfvr.mongodb.net/?appName=Hostel-form";

mongoose
  .connect(MONGO_URI)
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch((err) => console.error("❌ MongoDB Connection Error:", err));

// Create uploads folder
if (!fs.existsSync("uploads")) {
  fs.mkdirSync("uploads");
}

// Multer Storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024,
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Only image files are allowed!"));
    }
  },
});

// Schema
const applicationSchema = new mongoose.Schema({
  fullName: String,
  dob: String,
  gender: String,
  email: String,
  phone: String,
  address: String,
  course: String,
  year: String,
  fatherName: String,
  motherName: String,
  guardianContact: String,
  previousInstitution: String,
  nationality: String,
  bloodGroup: String,
  photo: String,

  status: {
    type: String,
    enum: ["Pending", "Approved"],
    default: "Pending",
  },

  submittedAt: {
    type: Date,
    default: Date.now,
  },
});

const Application = mongoose.model("Application", applicationSchema);

// =============================
// Submit Application
// =============================
app.post("/submit-application", upload.single("photo"), async (req, res) => {
  try {
    const {
      fullName,
      dob,
      gender,
      email,
      phone,
      address,
      course,
      year,
      fatherName,
      motherName,
      guardianContact,
      previousInstitution,
      nationality,
      bloodGroup,
    } = req.body;

    if (!req.file) {
      return res.status(400).json({
        message: "Photo is required",
      });
    }

    const application = new Application({
      fullName,
      dob,
      gender,
      email,
      phone,
      address,
      course,
      year,
      fatherName,
      motherName,
      guardianContact,
      previousInstitution,
      nationality,
      bloodGroup,
      photo: req.file.filename,
      status: "Pending",
    });

    await application.save();

    res.status(201).json({
      success: true,
      message: "Application Submitted Successfully",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
});

// =============================
// Get All Applications
// =============================
app.get("/applications", async (req, res) => {
  try {
    const applications = await Application.find().sort({
      submittedAt: -1,
    });

    res.status(200).json(applications);
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Error Fetching Applications",
    });
  }
});

// =============================
// Approve Application
// =============================
app.put("/applications/:id/approve", async (req, res) => {
  try {
    const updatedApplication = await Application.findByIdAndUpdate(
      req.params.id,
      {
        status: "Approved",
      },
      {
        new: true,
      }
    );

    if (!updatedApplication) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Application Approved Successfully",
      application: updatedApplication,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Approval Failed",
    });
  }
});

// =============================
// Delete Application
// =============================
app.delete("/applications/:id", async (req, res) => {
  try {
    const application = await Application.findById(req.params.id);

    if (!application) {
      return res.status(404).json({
        success: false,
        message: "Application not found",
      });
    }

    // Delete uploaded photo
    if (application.photo) {
      const photoPath = path.join(
        __dirname,
        "uploads",
        application.photo
      );

      if (fs.existsSync(photoPath)) {
        fs.unlinkSync(photoPath);
      }
    }

    await Application.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: "Application Deleted Successfully",
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      success: false,
      message: "Delete Failed",
    });
  }
});

// =============================
// Home Route
// =============================
app.get("/", (req, res) => {
  res.send("Hostel Application Backend Running Successfully ✅");
});

// =============================
// Start Server
// =============================
app.listen(PORT, () => {
  console.log(`🚀 Server Running On http://localhost:${PORT}`);
});