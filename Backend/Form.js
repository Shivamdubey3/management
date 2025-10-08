const express = require('express');
const cors = require('cors');
const multer = require('multer');
const fs = require('fs');
const mongoose = require('mongoose');
const path = require('path');

const app = express();
const PORT = 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Serve uploads folder
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// MongoDB Connection
mongoose.connect('mongodb://localhost:27017/referralDB', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ MongoDB Connected'))
.catch(err => console.error('❌ MongoDB connection error:', err));

// Define Candidate Schema
const candidateSchema = new mongoose.Schema({
  name: String,
  email: String,
  phone: String,
  jobTitle: String,
  status: { type: String, default: 'Pending' },
  resumeFile: String,
});

const Candidate = mongoose.model('Candidate', candidateSchema);

// Ensure uploads folder exists
if (!fs.existsSync('uploads')) {
  fs.mkdirSync('uploads');
}

// Multer config
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname),
});
const upload = multer({ storage });

// Upload Route
app.post('/api/upload', upload.single('resumeFile'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, message: 'No file uploaded' });
    }

    const newCandidate = new Candidate({
      name: req.body.name,
      email: req.body.email,
      phone: req.body.phone,
      jobTitle: req.body.jobTitle,
      resumeFile: req.file.filename,
    });

    await newCandidate.save();

    res.json({
      success: true,
      message: 'Form submitted successfully and data saved to MongoDB!',
      data: newCandidate,
    });
  } catch (error) {
    console.error('❌ Error:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// GET all candidates
app.get('/api/candidates', async (req, res) => {
  try {
    const candidates = await Candidate.find().sort({ _id: -1 });
    res.json({ success: true, data: candidates });
  } catch (error) {
    console.error('❌ Error fetching candidates:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Update candidate status
app.put('/api/candidates/:id/status', async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const candidate = await Candidate.findByIdAndUpdate(
      id,
      { status },
      { new: true }
    );

    if (!candidate) return res.status(404).json({ success: false, message: 'Candidate not found' });

    res.json({ success: true, data: candidate });
  } catch (error) {
    console.error('❌ Error updating status:', error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

app.listen(PORT, () => console.log(`🚀 Server running at http://localhost:${PORT}`));
// DELETE a candidate
app.delete('/api/candidates/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const candidate = await Candidate.findByIdAndDelete(id);
    if (!candidate) return res.status(404).json({ success: false, message: 'Candidate not found' });

    // Optional: remove resume file from uploads
    if (candidate.resumeFile) {
      const filePath = path.join(__dirname, 'uploads', candidate.resumeFile);
      if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
    }

    res.json({ success: true, message: 'Candidate deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, message: 'Server error' });
  }
});
