const Portfolio = require("../models/Portfolio");
const User = require("../models/User");

// AI prompt to portfolio converter (offline fallback)
const generatePortfolioFromPrompt = (prompt) => {
  const keywords = {
    web: {
      skills: ["HTML", "CSS", "JavaScript", "React", "Node.js"],
      tagline: "Web Developer",
    },
    mobile: {
      skills: ["React Native", "Flutter", "Android", "iOS"],
      tagline: "Mobile Developer",
    },
    data: {
      skills: ["Python", "Pandas", "Machine Learning", "SQL"],
      tagline: "Data Analyst",
    },
    design: {
      skills: ["Figma", "Adobe XD", "UI/UX", "Prototyping"],
      tagline: "UI/UX Designer",
    },
    default: {
      skills: ["HTML", "CSS", "JavaScript"],
      tagline: "Software Developer",
    },
  };

  let category = "default";
  const lowerPrompt = prompt.toLowerCase();

  if (lowerPrompt.includes("web")) category = "web";
  else if (lowerPrompt.includes("mobile") || lowerPrompt.includes("app"))
    category = "mobile";
  else if (lowerPrompt.includes("data") || lowerPrompt.includes("ml"))
    category = "data";
  else if (lowerPrompt.includes("design") || lowerPrompt.includes("ui"))
    category = "design";

  const selected = keywords[category];

  return {
    tagline: `Fresher | ${selected.tagline}`,
    bio: `Passionate ${selected.tagline} looking for opportunities to grow and contribute to innovative projects.`,
    skills: [{ category: "Technical Skills", items: selected.skills }],
    projects: [
      {
        title: "Sample Project",
        description: "Add your project details here",
        technologies: selected.skills.slice(0, 3),
        featured: true,
      },
    ],
  };
};

// Generate portfolio content from AI prompt
exports.generateFromPrompt = async (req, res) => {
  try {
    const { prompt } = req.body;

    if (!prompt) {
      return res.status(400).json({
        success: false,
        message: "Prompt is required",
      });
    }

    const generated = generatePortfolioFromPrompt(prompt);

    res.status(200).json({
      success: true,
      generated,
      usedFallback: true,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Create or Update Portfolio
exports.createOrUpdatePortfolio = async (req, res) => {
  try {
    const userId = req.user.id;
    const {
      username,
      personalInfo,
      about,
      skills,
      projects,
      experience,
      education,
      contact,
      theme,
      aiPrompt,
    } = req.body;

    let portfolioData = {
      userId,
      username: username || `user${userId.slice(-6)}`,
      personalInfo,
      about,
      skills,
      projects,
      experience,
      education,
      contact,
      theme,
    };

    // If AI prompt provided, generate content
    if (aiPrompt) {
      const aiGenerated = generatePortfolioFromPrompt(aiPrompt);
      portfolioData = {
        ...portfolioData,
        personalInfo: {
          ...portfolioData.personalInfo,
          tagline: aiGenerated.tagline,
          bio: aiGenerated.bio,
        },
        skills: aiGenerated.skills,
        projects: aiGenerated.projects,
      };
    }

    // Check if portfolio exists
    let portfolio = await Portfolio.findOne({ userId });

    if (portfolio) {
      // Update existing
      Object.assign(portfolio, portfolioData);
      await portfolio.save();
      return res.status(200).json({
        success: true,
        message: "Portfolio updated successfully",
        portfolio,
      });
    } else {
      // Create new
      portfolio = await Portfolio.create(portfolioData);
      return res.status(201).json({
        success: true,
        message: "Portfolio created successfully",
        portfolio,
      });
    }
  } catch (error) {
    // Handle duplicate username
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: "Username already taken. Try another.",
      });
    }

    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get My Portfolio
exports.getMyPortfolio = async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({ userId: req.user.id });

    if (!portfolio) {
      return res.status(404).json({
        success: false,
        message: "Portfolio not found. Create one first.",
      });
    }

    res.status(200).json({
      success: true,
      portfolio,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get Public Portfolio by Username
exports.getPublicPortfolio = async (req, res) => {
  try {
    const { username } = req.params;

    const portfolio = await Portfolio.findOne({
      username,
      isPublic: true,
    }).populate("userId", "name email");

    if (!portfolio) {
      return res.status(404).json({
        success: false,
        message: "Portfolio not found or private",
      });
    }

    // Increment views
    portfolio.views += 1;
    await portfolio.save();

    res.status(200).json({
      success: true,
      portfolio,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete Portfolio
exports.deletePortfolio = async (req, res) => {
  try {
    const portfolio = await Portfolio.findOneAndDelete({ userId: req.user.id });

    if (!portfolio) {
      return res.status(404).json({
        success: false,
        message: "Portfolio not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Portfolio deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
