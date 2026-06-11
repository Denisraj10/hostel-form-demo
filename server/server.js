const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// MongoDB Connection (Your provided URI)
const MONGO_URI = "mongodb+srv://rajdenis80_db_user:dbdenis@hostel-form.lmsvfvr.mongodb.net/?appName=Hostel-form";

mongoose.connect(MONGO_URI)
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch(err => console.error('❌ MongoDB Connection Error:', err));

// Multer Setup for Photo Upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ 
  storage: storage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5MB limit
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed!'), false);
    }
  }
});

// Create Uploads Folder if not exists
const fs = require('fs');
if (!fs.existsSync('uploads')) {
  fs.mkdirSync('uploads');
}

// Student Application Schema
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
  photo: String,           // filename
  submittedAt: { type: Date, default: Date.now }
});

const Application = mongoose.model('Application', applicationSchema);

// Routes

// Submit Application (Student Form)
app.post('/submit-application', upload.single('photo'), async (req, res) => {
  try {
    const { fullName, dob, gender, email, phone, address, course, year, 
            fatherName, motherName, guardianContact, previousInstitution, 
            nationality, bloodGroup } = req.body;

    if (!req.file) {
      return res.status(400).json({ message: 'Photo is required' });
    }

    const newApplication = new Application({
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
      photo: req.file.filename
    });

    await newApplication.save();
    res.status(201).json({ message: 'Application submitted successfully!' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error while submitting application' });
  }
});

// Get All Applications (Admin)
app.get('/applications', async (req, res) => {
  try {
    const applications = await Application.find().sort({ submittedAt: -1 });
    res.json(applications);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Error fetching applications' });
  }
});

// Test Route
app.get('/', (req, res) => {
  res.send('Hostel Application Backend is Running ✅');
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});