export type Project = { id: string; title: string; company: string; period: string; category: "Enterprise" | "Full Stack" | "IoT" | "AI / Computer Vision" | "Automation"; selected: boolean; contributions: string[]; summary: string; contribution?: string; result?: string; stack: string[]; isPrivate: boolean; link: string; caseStudy?: { problem: string; solution: string; challenges: string; impact: string } };

export const projects: Project[] = [
  {
    id: "excel-mapping",
    title: "Excel Mapping",
    company: "Personal Project",
    period: "Dec 2026",
    category: "Full Stack",
    selected: true,
    summary: "Declarative Excel & CSV to JSON mapper",
    contributions: [
      "Turn messy, non-tabular Excel (.xlsx, .xls, .ods) and CSV spreadsheets into structured JSON using reusable declarative mapping configs.",
      "Published as a reusable npm package with a Next.js and TypeScript web playground for building and testing mapping configurations.",
    ],
    stack: ["Next.js", "TypeScript", "npm"],
    isPrivate: false,
    link: "https://excelmapping.dev",
  },

  {
    id: "excel-mapping-module",
    title: "Excel Mapping Module",
    company: "Wilcon Depot, Inc.",
    period: "Dec 2026",
    category: "Enterprise",
    selected: false,
    summary: "Reusable internal Excel mapping microservice",
    contributions: [
      "Built a shared Excel mapping microservice and global helper that any internal developer can reuse across Wilcon systems.",
      "Created an Excel mapper interface allowing all developers in Wilcon to map and configure their own Excel templates for use in their own projects without writing custom parsers.",
      "Added a reusable Excel Map combo box connected directly to the mapping setups table so modules can dynamically select and apply saved configurations.",
    ],
    stack: ["Laravel", "Vue.js", "MySQL", "REST APIs"],
    isPrivate: true,
    link: "Wilcon Depot, Inc.",
  },

  {
    id: "koetts",
    title: "KoeTTS",
    company: "Personal Project",
    period: "Dec 2026",
    category: "AI / Computer Vision",
    selected: true,
    summary: "Expressive multi-voice manga page narration",
    contributions: [
      "Turns manga pages into expressive, multi-voice narration with distinct character voices, tone, and pacing instead of flat robotic text-to-speech.",
      "Designed a page-by-page flow paced in natural reading order so readers follow the artwork at their own eye.",
      "Built a distraction-free reading view with crisp manga pages and synced voice acting—no subtitle clutter or overlays.",
    ],
    stack: ["Python", "Hugging Face", "Next.js", "TypeScript", "Tailwind CSS"],
    isPrivate: false,
    link: "https://trykoetts.vercel.app/",
  },

  { 
    id: "health-benefits", 
    title: "Health Benefits Processing", 
    company: "Wilcon Depot, Inc.", 
    period: "Aug 2026 – Ongoing", 
    category: "Enterprise", 
    selected: false,
    summary: "Automated Excel-to-M3 benefits approval pipeline",
    contributions: [
      "Built a health benefits data pipeline that automatically extracts and processes data from three Excel file formats.",
      "Integrated Infor M3 to record transaction data used by HR, Accounts Payable (AP), and Accounts Receivable (AR) for employee billing.",
      "Implemented a multi-stage approval workflow across HR and finance teams, with rejection routing based on billing type.",
    ], 
    stack: ["Laravel", "Vue.js", "MySQL", "Infor M3", "Excel Import"], 
    isPrivate: true,
    link: "Wilcon Depot, Inc.",
  },

  {
    "id": "sales-mobility-approval",
    "title": "Sales Mobility Approval",
    "company": "Wilcon Depot, Inc.",
    "period": "Apr 2026 - Ongoing",
    "category": "Enterprise",
    "selected": false,
    "isPrivate": true,
    "summary": "Role-based M3 sales approval workflow",
    "contribution": "Developed role-based approval routing, including dedicated handling for zero-count and zero-adjustment transactions. Integrated item-level data retrieval from Infor M3 and built interfaces and filters tailored to count type and approver role, including approval-number filtering for cycle counts.",
    "result": "Enabled structured transaction review and approval, with routing to the appropriate approvers and access to relevant item data, filters, and approval views.",
    contributions: [
      "Built a Sales Mobility Approval system with initial and final approvers, routing transactions to authorized role levels based on count type, quantity, and approval thresholds.",
      "Implemented dedicated approval routing for zero-adjustment and zero-count transactions.",
      "Integrated Infor M3 to retrieve item-level data by item number for transaction review and approval.",
      "Developed transaction filters tailored to each count type, including approval-number filtering for cycle counts.",
      "Tailored the interface and approval views to each count type and approver role.",
    ],
    "stack": [
      "Laravel",
      "Vue.js",
      "MySQL",
      "Infor M3",
      "REST APIs"
    ],
    "link": "Wilcon Depot, Inc.",
  },

  {
    "id": "inventory-count",
    "title": "Inventory Count",
    "company": "Wilcon Depot, Inc.",
    "period": "Feb 2026 - July 2026",
    "category": "Enterprise",
    "selected": false,
    "summary": "Offline-first M3 inventory counting submission",
    "isPrivate": true,
    contributions: [
      "Integrated Infor M3 to retrieve inventory details by item number.",
      "Developed a submission process that captures inventory counts and count tag numbers alongside complete item data.",
      "Implemented IndexedDB for temporary local storage, enabling offline access to submitted inventory records.",
      "Connected approved inventory records to the Sales Mobility Approval workflow.",
    ],
    "stack": [
      "Laravel",
      "Vue.js",
      "MySQL",
      "IndexedDB",
      "REST APIs"
    ],
    "link": "Wilcon Depot, Inc.",
  },
  { 
    id: "bright-walk", 
    title: "Bright Walk", 
    company: "Linkd Solutions", 
    period: "Apr 2026", 
    category: "IoT", 
    selected: false,
    summary: "Assistive obstacle-sensing mobility alert device",
    contributions: [
      "Collaborated on Bright Walk, an assistive device prototype designed to attach to mobility equipment for persons with disabilities.",
      "Implemented distance sensing to detect obstacles ahead, with a buzzer that alerts users when an obstacle is nearby.",
      "Added a flashlight for visibility in low-light environments.",
      "Included a button-operated alarm that lets users alert others when assistance is needed.",
    ], 
    stack: ["Arduino Micro", "C++", "Sensors", "Embedded Systems"], 
    isPrivate: true,
    link: "Linkd Solutions",
  },
  {
    "id": "count-tag-qr",
    "title": "Count Tag QR",
    "company": "Wilcon Depot, Inc.",
    "period": "Jan 2026 - Feb 2026",
    "category": "Enterprise",
    "selected": false,
    "summary": "IP-aware branch QR tag generator",
    "isPrivate": true,
    contributions: [
      "Developed a count tag QR generator that creates the requested number of tags based on the user’s selected location and entered quantity.",
      "Automated current branch identification using the user’s IP address.",
      "Enabled printing of selected count tags or all generated tags for inventory counting.",
      "Used the ZXing library to generate QR codes.",
    ],
    "stack": [
      "Laravel",
      "Vue.js",
      "MySQL",
      "Zxing Library",
      "QR Codes",
    ],
    "link": "Wilcon Depot, Inc.",
  },
  {
    "id": "comunion-new-report-generation",
    "title": "ComUnion New Report Generation",
    "company": "Wilcon Depot, Inc.",
    "period": "Jan 2026",
    "category": "Enterprise",
    "selected": false,
    "summary": "Validated ComUnion IT report extension",
    "isPrivate": true,
    contributions: [
      "Developed a new report within the existing ComUnion reporting system by analyzing and extending its codebase.",
      "Implemented data insertion with validation checks to ensure records met report requirements.",
      "Added the required database entries to integrate the new report into the existing reporting workflow.",
    ],
    "stack": [
      "Laravel",
      "Vue.js",
      "MySQL",
      "ComUnion",
    ],
    "link": "Wilcon Depot, Inc.",
  },

  { 
    id: "manna-app", 
    title: "Manna", 
    company: "Personal Project", 
    period: "Jan 2026", 
    category: "Full Stack", 
    selected: true,
    summary: "PWA Bible reading tracker", 
    contribution: "Built reading progress tracking and implemented local storage to save Bible chapters for offline reading.",
    result: "Created a personal tool to keep track of Bible reading progress and access saved chapters without an internet connection.", 
    contributions: [
      "Developed Manna App as a Progressive Web App (PWA) with offline access to book chapters.",
      "Implemented local storage to save chapter content for reading without an internet connection.",
    ], 
    stack: ["TypeScript", "React", "PWA", "Local Storage", "Service Worker"], 
    isPrivate: false, 
    link: "https://my-manna-app.vercel.app/" 
  },
  { 
    id: "mpl-data-automation", 
    title: "MPL PH Dataset Builder", 
    company: "Personal Project", 
    period: "Nov 2025", 
    category: "Automation", 
    selected: false,
    summary: "Automated n8n match data scraper",
    contributions: [
      "Built an n8n workflow to scrape MPL Philippines match data across season pages and other relevant pages.",
      "Automated the collection and saving of each game’s data to Google Sheets, continuing until the final game was processed.",
    ], 
    stack: ["n8n", "Google Sheets", "Web Scraping", "Data Pipeline"], 
    isPrivate: false, 
    link: "https://github.com/theJeremiahManalang/mpl-ph-s16-ai-dataset-builder" 
  },
  { 
    id: "keynergy",  
    title: "Keynergy", 
    company: "Adamson University", 
    period: "Jan – May 2025", 
    category: "IoT", 
    selected: false,
    summary: "Raspberry Pi keypress energy monitor", 
    contribution: "Architected the Python/Firebase data pipeline and developed the C# visualization interface.",
    contributions: [
      "Built a data pipeline to track keyboard presses and estimate the energy generated by each press.",
      "Used a Raspberry Pi to read keyboard inputs and send the corresponding values to a computer.",
      "Integrated Firebase for real-time monitoring when the computer is connected to the internet.",
      "Developed a C# graphical interface to display keypress and estimated energy data.",
    ], 
    result: "Demonstrated low-latency synchronization between embedded hardware, cloud data, and desktop software.", 
    stack: ["C#", "Firebase", "Raspberry Pi Pico W"], 
    isPrivate: false, 
    link: "https://github.com/theJeremiahManalang/keynergy-ui" 
  },
  { 
    id: "uniform-detection", 
    title: "Uniform Detection & Smart Gate", 
    company: "Adamson University", 
    period: "Apr – May 2024", 
    category: "AI / Computer Vision", 
    selected: false,
    summary: "YOLOv3 vision-triggered smart gate system",
    contributions: [
      "Collaborated on training a YOLOv3 model with over 500 uniform images to detect required uniform items.",
      "Developed the IoT gate system to open when a white polo, navy pants, black shoes, and an ID are detected.",
      "Implemented item-specific LED indicators and a buzzer to alert users when the uniform is incomplete.",
    ], 
    stack: ["Python", "YOLOv3", "Arduino", "C++", "Computer Vision"], 
    isPrivate: false, 
    link: "https://github.com/theJeremiahManalang/Complete-Uniform-Detection-using-YOLOv3" 
  },
];

export const selectedProjects = projects.filter((project) => project.selected);

// First production role started at Aboitiz Foods Group (Jan 2025)
export const productionStartDate = { year: 2025, month: 1 } as const;

export function getProductionYears(referenceDate: Date = new Date()): number {
  const startMonthIndex = productionStartDate.month - 1;
  const elapsedMonths =
    (referenceDate.getFullYear() - productionStartDate.year) * 12 +
    (referenceDate.getMonth() - startMonthIndex);
  return Math.max(2, Math.floor(elapsedMonths / 12));
}

export const profile = { 
  name: "Jeremiah Manalang", 
  title: "Systems Developer & Solutions Engineer", 
  tagline: "Systems Developer building enterprise web applications, Infor M3 ERP integrations, and full-stack software supporting 110+ retail branches.", 
  location: "Manila, Philippines", 
  status: "Systems Developer at Wilcon Depot, Inc.", 
  email: "engr.jeremiah.m@gmail.com", 
  company: "Wilcon Depot, Inc.", 
  resumeUrl: "/data/pdf/jeremiah_manalang_cv_v2.pdf", 
  linkedin: "https://www.linkedin.com/in/jeremiah-manalang/", 
  github: "https://github.com/sweremiah", 
  x: "https://x.com/sweremiah",
  instagram: "https://instagram.com/mayajere_", 
  about: "I currently work across Laravel, Vue.js, Next.js, TypeScript, backend integrations, and embedded systems, turning operational problems into reliable software used in the real world.", 
  stats: [{ value: "3+", label: "Years Building Software", sub: "Enterprise, web & embedded" }, { value: "110+", label: "Branches Supported", sub: "Enterprise operations" }, { value: "500+", label: "Users Served", sub: "Business & organization scale" }] };

export function formatSocialHandle(
  url: string,
  platform: "github" | "linkedin" | "x" | "instagram"
): string {
  try {
    const segments = new URL(url).pathname.split("/").filter(Boolean);
    if (segments.length === 0) return url;
    if (platform === "linkedin") {
      return segments[0] === "in" && segments[1]
        ? `in/${segments[1]}`
        : segments.join("/");
    }
    return `@${segments[0].replace(/^@/, "")}`;
  } catch {
    return url;
  }
}

export function formatDisplayUrl(url: string): string {
  try {
    const parsed = new URL(url);
    return `${parsed.hostname.replace(/^www\./, "")}${parsed.pathname.replace(/\/+$/, "")}`;
  } catch {
    return url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/+$/, "");
  }
}

export const experience = [
  { 
    id: "wilcon", 
    period: "Dec 2025 – Now", 
    role: "Systems Developer",
    company: "Wilcon Depot, Inc.", 
    type: "Full-time · On-site", 
    location: "Quezon City, Philippines", 
    bullets: [
      "I build systems and automations focused on internal processes and workflows for numerous departments, and produce production-ready code using Vue.js, PHP, Laravel and many more.",
    ], 
    stack: ["Laravel", "PHP", "Vue.js", "MySQL", "Infor M3", "REST APIs", "IndexedDB"] 
  },
  {
    id: "devcon-manila",
    period: "Jul 2026 - Now",
    role: "Frontend Developer",
    company: "DEVCON Manila",
    type: "Technology Office",
    location: "Manila, Philippines",
    bullets: [
      "I contributed to the initial UI/UX design and implementation of Built in Manila for a consistent user experience, while also supporting backend development including database tables and core functionality.",
    ],
    stack: ["Next.js", "React", "Drizzle ORM", "Typescript", "Tailwind CSS"],
  },
  { 
    id: "aboitiz-foods", 
    period: "Jan 2025 – Mar 2025", 
    role: "Software Developer Intern", 
    company: "Aboitiz Foods Group", 
    type: "Internship · Hybrid", 
    location: "Taguig, Philippines", 
    bullets: [
      "I built a customer-facing payment request web app integrated with Google Sheets for real-time tracking and Google Drive for multi-file uploads, streamlining submissions and reducing manual coordination.",
    ], 
    stack: ["JavaScript", "jQuery", "Google Apps Script", "Google Sheets", "Google Drive"] 
  },
  { id: "schneider-electric", 
    period: "Jun 2023 – Jul 2023", 
    role: "Digital Transformation Intern", 
    company: "Schneider Electric Philippines", 
    type: "Internship · On-site", 
    location: "Cavite, Philippines", 
    bullets: [
      "I designed and built the UI/UX and frontend interactions in Unity (C#) for a 3D logistics simulation prototype modeling box positioning and container filling.",
    ], 
    stack: ["Unity", "C#", "UI/UX"] 
  },
];

export const awards = [
  { id: "sla-osa", title: "St. Vincent de Paul Student Leadership Award — Rank 9", short_title: "SSVP Leadership Award ~ Rank 9", company: "Adamson University", fullcompany: "Adamson University — Office of Student Affairs", period: "Apr 2025", image: "/images/awards/stvincentdepaulaward.jpg", description: ["Recognized for **sustained excellence in student leadership and organizational impact** across the 2024–2025 graduating class."], isPrivate: true, homepage: true },
  { id: "cpe-breadboard-2023", title: "CpEntellihente v5.0 Breadboarding Competition — Champion", short_title: "University Breadboarding ~ Champion", company: "ACOES", fullcompany: "Adamson Computer Engineering Society", period: "Nov 2023", image: "/images/awards/cpebreadboard2023.jpg", description: ["Won the university breadboarding competition through practical circuit design and implementation."], isPrivate: true, homepage: true },
  { id: "icpep-breadboard-2023", title: "ICpEP-NCR Breadboarding Competition — 3rd Runner-Up", short_title: "NCR Breadboarding ~ 3rd Runner-Up", company: "ICpEP-NCR", fullcompany: "Institute of Computer Engineers of the Philippines — NCR", period: "Dec 2023", image: "/images/awards/icpepbreadboard2023.jpg", description: ["Placed at the regional level in a hands-on breadboard design and implementation competition."], isPrivate: true, homepage: false },
  { id: "sla", title: "Computer Engineering Student Leadership Award", short_title: "CpE Student Leadership Award", company: "Adamson University", fullcompany: "Adamson University — Computer Engineering Department", period: "Apr 2025", image: "/images/awards/cpedeptaward.jpg", description: ["Recognized for **leadership and service** within the Computer Engineering community."], isPrivate: true, homepage: false },
  { id: "altruhack", title: "AltruHack Social Impact Hackathon — Finalist", short_title: "AltruHack Hackathon ~ Finalist", company: "AdU NEST", fullcompany: "Adamson University NEST", period: "Jul 2021", image: "/images/awards/altruhack.jpg", description: ["Reached the finals with a team-developed prototype addressing a social-impact challenge."], isPrivate: true, homepage: true },
];

export const education = [
  { id: "adu", period: "2020 – 2025", degree: "B.S. Computer Engineering", school: "Adamson University", location: "Manila, Philippines", honor: "GWA: 1.64 · 1.00 highest", bullets: ["Ranked **9th in the St. Vincent de Paul Student Leadership Awards** for the 2024–2025 graduating class.", "Led university-wide and engineering organizations, including a sports program engaging **400+ student-athletes across eight colleges**.", "Served as Executive President of ACOES when it was recognized among the university’s **top six organizations out of 40+**."] },
  { id: "ipsa", period: "2018 – 2020", degree: "Senior High — STEM", school: "International Philippine School in Al-Khobar", location: "Al-Khobar, Saudi Arabia", honor: "With Honors", bullets: ["Developed an early interest in programming, web development, and engineering systems."] },
];

export const leadershipExperience = [
  {
    id: "ausg-sports-chairperson",
    role: "Chairperson for Sports and Recreations",
    organization: "Adamson University Student Government",
    period: "Sep 2024 – Jul 2025",
    bullets: [
      "Led a five-member committee in organizing a three-month university sportsfest, engaging over 400 college students across eight sports.",
    ],
  },
  {
    id: "acoes-president",
    role: "Executive President",
    organization: "Adamson Computer Engineering Society (ACOES)",
    period: "Jun 2023 – Jul 2024",
    bullets: [
      "Led over 30 members in delivering events and initiatives for Computer Engineering students, helping the society earn a Top 6 ranking among recognized student organizations.",
    ],
  },
  {
    id: "engineering-council-vice-president",
    role: "Executive Vice President for Internal Affairs",
    organization: "Adamson University – Engineering Student Council",
    period: "Dec 2022 – May 2023",
    bullets: [
      "Supported the planning and coordination of College of Engineering events, working with fellow council members to deliver activities for engineering students.",
    ],
  },
  {
    id: "engineering-council-treasurer",
    role: "Executive Treasurer",
    organization: "Adamson University – Engineering Student Council",
    period: "Jun 2022 – Dec 2022",
    bullets: [
      "Managed the council’s finances and maintained financial records and reports to support organizational activities and accountability.",
    ],
  },
];

export type Certification = {
  id: string;
  title: string;
  issuer: string;
  period: string;
  credentialUrl?: string;
  homepage: boolean;
};

export const certifications: Certification[] = [
  {
    id: "python-essentials-2",
    title: "Python Essentials 2",
    issuer: "Cisco Networking Academy",
    period: "October 26, 2026",
    credentialUrl: "https://www.credly.com/earner/earned/badge/302eab9a-4bcd-401e-94cd-ee36126bc7e4",
    homepage: true,
  },
  {
    id: "python-essentials-1",
    title: "Python Essentials 1",
    issuer: "Cisco Networking Academy",
    period: "October 13, 2026",
    credentialUrl: "https://www.credly.com/earner/earned/badge/16138e86-170e-4418-a7d2-8756d4074376",
    homepage: true,
  },
  {
    id: "introduction-to-cybersecurity",
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    period: "October 10, 2025",
    credentialUrl: "https://www.credly.com/badges/74bbddf2-63e0-42eb-ba40-3375c75ca9f0/public_url",
    homepage: true,
  },
];

export const techStack = {
  "Frontend": ["JavaScript", "TypeScript", "Vue.js", "React", "Next.js", "Tailwind CSS", "PWA"],
  "Backend": ["Firebase", "Cloud Firestore", "PHP", "Laravel", "MySQL", "REST APIs"],
  "Automation & Delivery": ["Git", "GitHub", "Cron Jobs", "Google Apps Script"],
  "Embedded & IoT": ["Arduino", "ESP32", "Raspberry Pi", "C", "C++"],
  "AI & Computer Vision": ["Python", "PyTorch", "YOLO", "Roboflow"],
  "AI Tools": ["ChatGPT Codex", "Claude", "Hugging Face"],
};
