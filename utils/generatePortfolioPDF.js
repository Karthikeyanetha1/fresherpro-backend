const fs = require("fs");
const path = require("path");
const PDFDocument = require("pdfkit");

const generatePortfolioPDF = (portfolio) => {
  return new Promise((resolve, reject) => {
    try {
      const fileName = `portfolio_${portfolio._id}.pdf`;
      const filePath = path.join(__dirname, "..", fileName);

      const doc = new PDFDocument();
      const stream = fs.createWriteStream(filePath);

      doc.pipe(stream);

      doc.fontSize(22).text(portfolio.name, { underline: true });
      doc.moveDown();

      doc.fontSize(14).text(`Bio:\n${portfolio.bio}`);
      doc.moveDown();

      doc.fontSize(14).text(`Skills:\n${portfolio.skills}`);
      doc.moveDown();

      doc.fontSize(14).text(`Projects:\n${portfolio.projects}`);
      doc.moveDown();

      doc.fontSize(12).text(`Theme: ${portfolio.theme}`);

      doc.end();

      stream.on("finish", () => resolve(filePath));
      stream.on("error", reject);
    } catch (err) {
      reject(err);
    }
  });
};

module.exports = generatePortfolioPDF;
