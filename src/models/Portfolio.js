const mongoose = require("mongoose");

const portfolioSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  username: { type: String, required: true, unique: true, lowercase: true, trim: true },
  personalInfo: {
    fullName: { type: String, required: true },
    tagline: String,
    bio: String,
    profileImage: String,
    location: String
  },
  skills: [{
    category: String,
    items: [String]
  }],
  projects: [{
    title: { type: String, required: true },
    description: String,
    technologies: [String],
    liveLink: String,
    githubLink: String,
    featured: { type: Boolean, default: false }
  }],
  experience: [{
    company: String,
    role: String,
    duration: String,
    description: String
  }],
  contact: {
    email: String,
    github: String,
    linkedin: String,
    twitter: String
  },
  theme: { type: String, enum: ["minimal", "modern", "creative"], default: "minimal" },
  isPublic: { type: Boolean, default: true },
  views: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model("Portfolio", portfolioSchema);
