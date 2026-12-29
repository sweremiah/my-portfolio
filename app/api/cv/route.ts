import PDFDocument from "pdfkit";
import { awards, certifications, education, experience, formatDisplayUrl, leadershipExperience, profile, projects, techStack } from "@/data/portfolio";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  const doc = new PDFDocument({ size: "LETTER", margins: { top: 38, bottom: 38, left: 43, right: 43 }, bufferPages: true });
  const chunks: Buffer[] = [];
  doc.on("data", (chunk: Buffer) => chunks.push(chunk));
  const finished = new Promise<void>((resolve, reject) => {
    doc.on("end", resolve);
    doc.on("error", reject);
  });

  const left = 43;
  const width = doc.page.width - 86;
  const clean = (text: string) => text.replace(/\*\*/g, "").replace(/[–—]/g, "-").replace(/’/g, "'").replace(/·/g, "|");
  const ensureSpace = (height: number) => {
    if (doc.y + height > doc.page.height - 45) doc.addPage();
  };
  const section = (title: string) => {
    ensureSpace(55);
    doc.moveDown(0.6).font("Helvetica-Bold").fontSize(10.5).text(title.toUpperCase(), left, doc.y);
    doc.moveTo(left, doc.y + 2).lineTo(left + width, doc.y + 2).lineWidth(0.6).stroke();
    doc.moveDown(0.5);
  };
  const entry = (title: string, period: string, subtitle: string, bullets: string[] = []) => {
    const titleWidth = width - 125;
    doc.font("Helvetica-Bold").fontSize(9.5);
    const titleHeight = doc.heightOfString(clean(title), { width: titleWidth });
    doc.font("Helvetica-Oblique").fontSize(9);
    const subtitleHeight = doc.heightOfString(clean(subtitle), { width });
    const firstBulletHeight = bullets.length ? doc.font("Helvetica").heightOfString(clean(bullets[0]), { width: width - 14 }) : 0;
    ensureSpace(titleHeight + subtitleHeight + firstBulletHeight + 14);
    const y = doc.y;
    doc.font("Helvetica-Bold").fontSize(9.5).text(clean(title), left, y, { width: titleWidth });
    doc.font("Helvetica").fontSize(9).text(clean(period), left + titleWidth, y, { width: 125, align: "right" });
    doc.y = y + titleHeight;
    doc.font("Helvetica-Oblique").fontSize(9).text(clean(subtitle), left, doc.y, { width });
    for (const bullet of bullets) {
      doc.font("Helvetica").fontSize(9);
      const text = clean(bullet);
      ensureSpace(doc.heightOfString(text, { width: width - 14 }) + 4);
      doc.text(`• ${text}`, left + 4, doc.y, { width: width - 4, indent: 0, lineGap: 1 });
    }
    doc.moveDown(0.5);
  };

  doc.font("Helvetica-Bold").fontSize(19).text("JEREMIAH L. MANALANG", { align: "center" });
  doc.font("Helvetica").fontSize(9).text(`${profile.location} | ${profile.email}`, { align: "center" });
  doc.text(`${formatDisplayUrl(profile.linkedin)} | ${formatDisplayUrl(profile.github)}`, { align: "center" });
  section("Professional experience");
  experience.forEach((job) => entry(job.company, job.period, `${job.role} | ${job.location}`, job.bullets));
  section("Education");
  education.forEach((item) => entry(item.degree, item.period, `${item.school} | ${item.location}`, [item.honor, ...item.bullets]));
  section("Project experience");
  projects.forEach((project) => entry(project.title, project.period, `${project.company} | ${project.stack.join(", ")}`, project.contributions));
  section("Leadership experience");
  leadershipExperience.forEach((item) => entry(item.organization, item.period, item.role, item.bullets));
  section("Certifications");
  certifications.forEach((item) => entry(item.title, item.period, item.issuer));
  section("Awards");
  awards.forEach((item) => entry(item.title, item.period, item.fullcompany, item.description));
  section("Tech stack");
  Object.entries(techStack).forEach(([category, items]) => {
    doc.font("Helvetica").fontSize(9);
    const text = `${category}: ${items.join(", ")}`;
    ensureSpace(doc.heightOfString(clean(text), { width }) + 3);
    doc.text(clean(text), left, doc.y, { width });
  });
  const pages = doc.bufferedPageRange();
  for (let i = 0; i < pages.count; i++) {
    doc.switchToPage(i);
    doc.page.margins.bottom = 0;
    doc.font("Helvetica").fontSize(8).text(String(i + 1), left, doc.page.height - 28, { width, align: "right", lineBreak: false });
  }
  doc.end();
  await finished;
  return new Response(new Uint8Array(Buffer.concat(chunks)), {
    headers: { "Content-Type": "application/pdf", "Content-Disposition": 'attachment; filename="jeremiah-manalang-cv.pdf"', "Cache-Control": "no-store" },
  });
}
