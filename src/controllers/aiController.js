exports.generateSummary = async (req, res) => {
  try {
    const { fullName, role, skills } = req.body;
    if (!fullName || !role) {
      return res.status(400).json({ success: false, message: "fullName and role are required" });
    }
    const skillsText = Array.isArray(skills) ? skills.join(", ") : skills || "";
    const text = `${fullName} is a ${role} with skills in ${skillsText}. They are motivated to grow in a professional environment and deliver consistent, reliable results.`;
    res.status(200).json({ summary: text, usedFallback: true });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
