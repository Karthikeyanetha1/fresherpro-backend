import PDFDocument from "pdfkit";

export const generateAIResumePDF = (aiResume, res) => {
  const doc = new PDFDocument({ margin: 40 });

  res.setHeader("Content-Type", "application/pdf");
  res.setHeader(
    "Content-Disposition",
    `attachment; filename="${aiResume.name}_AI_Resume.pdf"`
  );

  doc.pipe(res);

  doc.fontSize(22).text(aiResume.name, { align: "center" });
  doc.moveDown();
  doc.fontSize(14).text(aiResume.role, { align: "center" });

  doc.moveDown(2);
  doc.fontSize(12).text(aiResume.resume);

  doc.end();
};
