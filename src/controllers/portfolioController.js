const Portfolio = require("../models/Portfolio");

exports.createOrUpdatePortfolio = async (req, res) => {
  try {
    const userId = req.user.id;
    let portfolio = await Portfolio.findOne({ userId });
    if (portfolio) {
      Object.assign(portfolio, req.body);
      await portfolio.save();
      return res.status(200).json({ success: true, message: "Portfolio updated", portfolio });
    } else {
      portfolio = await Portfolio.create({ ...req.body, userId });
      return res.status(201).json({ success: true, message: "Portfolio created", portfolio });
    }
  } catch (error) {
    if (error.code === 11000) {
      return res.status(400).json({ success: false, message: "Username already taken" });
    }
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getMyPortfolio = async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({ userId: req.user.id });
    if (!portfolio) return res.status(404).json({ success: false, message: "Portfolio not found" });
    res.status(200).json({ success: true, portfolio });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.getPublicPortfolio = async (req, res) => {
  try {
    const portfolio = await Portfolio.findOne({ username: req.params.username, isPublic: true });
    if (!portfolio) return res.status(404).json({ success: false, message: "Portfolio not found" });
    portfolio.views += 1;
    await portfolio.save();
    res.status(200).json({ success: true, portfolio });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

exports.deletePortfolio = async (req, res) => {
  try {
    const portfolio = await Portfolio.findOneAndDelete({ userId: req.user.id });
    if (!portfolio) return res.status(404).json({ success: false, message: "Portfolio not found" });
    res.status(200).json({ success: true, message: "Portfolio deleted" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
