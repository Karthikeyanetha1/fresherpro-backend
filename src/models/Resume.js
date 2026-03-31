const mongoose = require("mongoose");

const resumeSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  title: { type: String, required: true, trim: true, default: "My Resume" },
  template: { type: String, enum: ["minimal", "modern", "professional", "creative"], default: "minimal" },
  personalInfo: {
    fullName: { type: String, required: true },
    email: { type: String, required: true },
    phone: String,
    location: String,
    linkedin: String,
    github: String,
    portfolio: String
  },
  summary: { type: String, maxlength: 500 },
  education: [{
    institution: String,
    degree: String,
    field: String,
    startDate: String,
    endDate: String,
    cgpa: String
  }],
  experience: [{
    company: String,
    role: String,
    location: String,
    startDate: String,
    endDate: String,
    current: { type: Boolean, default: false },
    description: String
  }],
  projects: [{
    title: String,
    description: String,
    technologies: [String],
    link: String,
    githubLink: String
  }],
  skills: {
    technical: [String],
    soft: [String],
    tools: [String]
  },
  certifications: [{
    name: String,
    issuer: String,
    date: String
  }]
}, { timestamps: true });

module.exports = mongoose.model("Resume", resumeSchema);
