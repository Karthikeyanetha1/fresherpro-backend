const mongoose = require('mongoose');

const portfolioSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  username: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true,
    match: /^[a-z0-9_-]{3,20}$/
  },
  personalInfo: {
    fullName: { type: String, required: true },
    tagline: String,
    bio: String,
    profileImage: String,
    location: String
  },
  about: {
    description: String,
    highlights: [String]
  },
  skills: [{
    category: String, // e.g., "Frontend", "Backend"
    items: [String]
  }],
  projects: [{
    title: { type: String, required: true },
    description: String,
    technologies: [String],
    liveLink: String,
    githubLink: String,
    image: String,
    featured: { type: Boolean, default: false }
  }],
  experience: [{
    company: String,
    role: String,
    duration: String,
    description: String
  }],
  education: [{
    institution: String,
    degree: String,
    year: String,
    cgpa: String
  }],
  contact: {
    email: String,
    phone: String,
    github: String,
    linkedin: String,
    twitter: String,
    portfolio: String
  },
  theme: {
    type: String,
    enum: ['minimal', 'modern', 'creative'],
    default: 'minimal'
  },
  isPublic: {
    type: Boolean,
    default: true
  },
  views: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Index for fast username lookups
portfolioSchema.index({ username: 1 });
portfolioSchema.index({ userId: 1 });

module.exports = mongoose.model('Portfolio', portfolioSchema);
