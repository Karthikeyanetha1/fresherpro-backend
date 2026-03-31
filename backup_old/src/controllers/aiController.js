// AI Controller - Offline smart summary generator with future online AI integration

exports.generateSummary = async (req, res) => {
  try {
    const { fullName, role, skills, summary, prompt } = req.body;

    if (!fullName || !role) {
      return res.status(400).json({
        success: false,
        message: "fullName and role are required to generate a summary",
      });
    }

    // Convert skills to readable text
    let skillsText = "";
    if (Array.isArray(skills)) {
      skillsText = skills.join(", ");
    } else if (typeof skills === "string") {
      skillsText = skills;
    }

    // Use user summary or prompt as context
    const extraContext =
      summary?.trim() ||
      prompt?.trim() ||
      "eager to apply academic knowledge to real-world projects.";

    // Offline AI-style summary generation
    const text = `${fullName} is a ${role} with skills in ${skillsText}. ${extraContext} They are motivated to grow in a professional environment and deliver consistent, reliable results.`;

    res.status(200).json({
      summary: text,
      usedFallback: true, // Indicates offline mode
    });
  } catch (err) {
    console.error("Offline AI summary error:", err.message);
    res.status(500).json({
      success: false,
      message: "Error generating offline summary",
      error: err.message,
    });
  }
};

// Future: Improve summary with better templates
exports.improveSummary = async (req, res) => {
  try {
    const { summary, role, targetCompany } = req.body;

    if (!summary) {
      return res.status(400).json({
        success: false,
        message: "Summary text is required",
      });
    }

    // Simple improvement logic
    const improved = summary
      .replace(/\bi am\b/gi, "I'm")
      .replace(/\bwant to\b/gi, "aim to")
      .replace(/\bgood at\b/gi, "proficient in")
      .trim();

    res.status(200).json({
      success: true,
      improvedSummary: improved,
      usedFallback: true,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Generate ATS-friendly keywords
exports.generateATSKeywords = async (req, res) => {
  try {
    const { role, skills } = req.body;

    const commonATSKeywords = {
      developer: ["Software Development", "Agile", "Problem Solving", "Team Collaboration"],
      designer: ["UI/UX", "User Research", "Wireframing", "Visual Design"],
      analyst: ["Data Analysis", "SQL", "Reporting", "Business Intelligence"],
      default: ["Communication", "Time Management", "Critical Thinking"],
    };

    const roleKey = Object.keys(commonATSKeywords).find(key => 
      role?.toLowerCase().includes(key)
    ) || 'default';

    const keywords = [...new Set([
      ...commonATSKeywords[roleKey],
      ...(Array.isArray(skills) ? skills : [])
    ])];

    res.status(200).json({
      success: true,
      keywords,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
