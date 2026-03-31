import PDFDocument from "pdfkit";
import { generateAIContent } from "./aiResumeContent.js";

export function generateResumePDF(resume, res, template = "classic") {
  const doc = new PDFDocument({ margin: 40 });

  res.setHeader("Content-Type", "application/pdf");
  res.setHeader(
    "Content-Disposition",
    `attachment; filename=${resume.name.replace(" ", "_")}_resume.pdf`
  );

  doc.pipe(res);

  const ai = generateAIContent(resume);

  if (template === "canva") {
    canvaTemplate(doc, resume, ai);
  } else if (template === "modern") {
    modernTemplate(doc, resume, ai);
  } else {
    classicTemplate(doc, resume, ai);
  }

  doc.end();
}

/* ================= CANVA TEMPLATE ================= */
function canvaTemplate(doc, r, ai) {
  doc.rect(0, 0, 612, 120).fill("#1f2937");

  doc
    .fillColor("#ffffff")
    .fontSize(26)
    .text(r.name, 40, 35);

  doc
    .fontSize(14)
    .fillColor("#d1d5db")
    .text(r.role, 40, 70);

  doc.moveDown(4).fillColor("#000000");

  section(doc, "Profile");
  doc.text(ai.summary);

  section(doc, "Skills");
  doc.text(ai.skillsFormatted);

  section(doc, "Experience");
  doc.text(ai.experience);

  if (ai.projects) {
    section(doc, "Projects");
    doc.text(ai.projects);
  }

  section(doc, "Links");
  if (r.github)
    doc.fillColor("blue").text(`GitHub: ${r.github}`, {
      link: r.github,
      underline: true,
    });
  if (r.linkedin)
    doc.fillColor("blue").text(`LinkedIn: ${r.linkedin}`, {
      link: r.linkedin,
      underline: true,
    });

  doc.fillColor("black");
}

/* ================= MODERN TEMPLATE ================= */
function modernTemplate(doc, r, ai) {
  doc.fontSize(24).text(r.name);
  doc.fontSize(14).fillColor("gray").text(r.role);
  doc.moveDown();

  section(doc, "Summary");
  doc.text(ai.summary);

  section(doc, "Skills");
  doc.text(ai.skillsFormatted);

  section(doc, "Experience");
  doc.text(ai.experience);
}

/* ================= CLASSIC TEMPLATE ================= */
function classicTemplate(doc, r, ai) {
  doc.fontSize(20).text(r.name, { align: "center" });
  doc.fontSize(12).text(r.role, { align: "center" });
  doc.moveDown();

  section(doc, "Education");
  doc.text(r.education);

  section(doc, "Skills");
  doc.text(ai.skillsFormatted);

  section(doc, "Experience");
  doc.text(ai.experience);
}

/* ================= HELPERS ================= */
function section(doc, title) {
  doc.moveDown();
  doc.fontSize(14).fillColor("#111").text(title, { underline: true });
  doc.moveDown(0.5);
  doc.fontSize(11).fillColor("#333");
}
