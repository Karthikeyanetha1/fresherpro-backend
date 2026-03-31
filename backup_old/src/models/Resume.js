const mongoose = require("mongoose");

const resumeSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    title: {
      type: String,
      required: [true, "Resume title is required"],
      trim: true,
      default: "My Resume",
    },
    template: {
      type: String,
      enum: ["minimal", "modern", "professional", "creative"],
      default: "minimal",
    },
    personalInfo: {
      fullName: { type: String, required: true },
      email: { type: String, required: true },
      phone: String,
      location: String,
      linkedin: String,
      github: String,
      portfolio: String,
      profileImage: String,
    },
    summary: {
      type: String,
      maxlength: 500,
    },
    objective: {
      type: String,
      maxlength: 300,
    },
    education: [
      {
        institution: { type: String, required: true },
        degree: { type: String, required: true },
        field: String,
        startDate: String,
        endDate: String,
        cgpa: String,
        description: String,
      },
    ],
    experience: [
      {
        company: { type: String, required: true },
        role: { type: String, required: true },
        location: String,
        startDate: String,
        endDate: String,
        current: { type: Boolean, default: false },
        description: String,
        achievements: [String],
      },
    ],
    projects: [
      {
        title: { type: String, required: true },
        description: String,
        technologies: [String],
        link: String,
        githubLink: String,
        startDate: String,
        endDate: String,
      },
    ],
    skills: {
      technical: [String],
      soft: [String],
      languages: [String],
      tools: [String],
    },
    certifications: [
      {
        name: String,
        issuer: String,
        date: String,
        link: String,
      },
    ],
    achievements: [String],
    languages: [
      {
        name: String,
        proficiency: {
          type: String,
          enum: ["Basic", "Intermediate", "Fluent", "Native"],
        },
      },
    ],
    interests: [String],
    isPublic: {
      type: Boolean,
      default: false,
    },
    atsScore: {
      type: Number,
      min: 0,
      max: 100,
      default: 0,
    },
  },
  {
    timestamps: true,
  }
);

// Index for faster queries
resumeSchema.index({ userId: 1 });
resumeSchema.index({ createdAt: -1 });

module.exports = mongoose.model("Resume", resumeSchema);
