export function generateAIContent(resume) {
  const role = resume.role || "Software Developer";
  const skills = resume.skills || "JavaScript, Web Development";

  return {
    summary: `Entry-level ${role} with hands-on experience in building real-world applications. Strong foundation in ${skills}. Passionate about clean code, problem solving, and continuous learning.`,

    experience:
      resume.experience && resume.experience !== "Fresher"
        ? resume.experience
        : `• Developed full-stack web applications using modern technologies.
• Built REST APIs and integrated databases.
• Worked on real-world projects focusing on performance and usability.`,

    projects:
      resume.projects
        ? resume.projects
            .split(",")
            .map(
              (p) =>
                `• ${p.trim()} – Designed, developed, and deployed using modern web technologies.`
            )
            .join("\n")
        : "",

    skillsFormatted: skills
      .split(",")
      .map((s) => `• ${s.trim()}`)
      .join("\n"),
  };
}



