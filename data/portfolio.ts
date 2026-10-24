export type Project = { id: string; title: string; company: string; period: string; category: "Enterprise" | "Full Stack" | "IoT" | "AI / Computer Vision" | "Automation"; summary: string; contribution: string; result: string; stack: string[]; isPrivate: boolean; link?: string; caseStudy?: { problem: string; solution: string; challenges: string; impact: string } };

export const projects: Project[] = [
  {
    "company": "Wilcon Depot, Inc.",
    "period": "2026 - Present",
    "category": "Enterprise",
    "isPrivate": true,
    "id": "count-tag-qr",
    "title": "Count Tag QR",
    "summary": "Creates QR count tags based on the number of distinct items identified in a display, warehouse, or floorstock location.",
    "contribution": "Developed the location-based count-tag creation workflow and QR generation used to identify tags during inventory counting.",
    "result": "Gives inventory teams identifiable count tags that connect a physical counting location to captured item counts.",
    "stack": [
      "Laravel",
      "Vue.js",
      "MySQL",
      "QR Codes"
    ],
    "caseStudy": {
      "problem": "Inventory teams needed identifiable count tags before recording items across different physical locations.",
      "solution": "Users determine the number of distinct items at a location, enter that number and location, and generate the corresponding QR count tags.",
      "challenges": "Keeping tag quantity separate from counted item quantity and preserving the location reference throughout the counting workflow.",
      "impact": "Creates the tag references used by Inventory Count and the downstream approval process."
    }
  },
  {
    "company": "Wilcon Depot, Inc.",
    "period": "2026 - Present",
    "category": "Enterprise",
    "isPrivate": true,
    "id": "inventory-count",
    "title": "Inventory Count",
    "summary": "Captures item numbers, count-tag references, branches, and counted quantities with temporary IndexedDB storage for online and offline work.",
    "contribution": "Developed the inventory-entry flow, IndexedDB persistence, and submission handoff to the departmental approval system.",
    "result": "Keeps counts available locally despite connection changes, then sends confirmed records for review when connected.",
    "stack": [
      "Laravel",
      "Vue.js",
      "MySQL",
      "IndexedDB",
      "REST APIs"
    ],
    "caseStudy": {
      "problem": "Inventory counting must continue when branch connectivity is unreliable.",
      "solution": "Store the item number, count-tag QR reference, branch, and quantity in IndexedDB before confirmed records are submitted for system approval.",
      "challenges": "Distinguishing local confirmation and submission from the departmental approvals that authorize the final inventory update.",
      "impact": "Connects physical count tags to locally retained records and the Sales Mobility Approval workflow."
    }
  },
  {
    "company": "Wilcon Depot, Inc.",
    "period": "2026 - Present",
    "category": "Enterprise",
    "isPrivate": true,
    "id": "sales-mobility-approval",
    "title": "Sales Mobility Approval",
    "summary": "Routes submitted inventory counts to the departments responsible for verifying quantities before approved records are saved in Infor M3.",
    "contribution": "Developed department-specific approval queues, quantity-review workflows, and the integration that sends approved counts to Infor M3.",
    "result": "Supports inventory review across 110+ branches with departmental accountability before the final inventory update.",
    "stack": [
      "Laravel",
      "Vue.js",
      "MySQL",
      "Infor M3",
      "REST APIs"
    ],
    "caseStudy": {
      "problem": "Different departments must verify their assigned inventory counts before those quantities reach the ERP.",
      "solution": "Receive submitted counts from Inventory Count, route them to the responsible departmental queues, and send them to Infor M3 after the required approvals.",
      "challenges": "Maintaining department-specific responsibilities and keeping pending or unapproved counts out of the final ERP handoff.",
      "impact": "Connects branch counting to a controlled review process and approved inventory records in Infor M3."
    }
  },
  { 
    id: "health-benefits", 
    title: "Health Benefits Processing", 
    company: "Wilcon Depot, Inc.", 
    period: "2026 – Present", 
    category: "Enterprise", 
    summary: "A controlled processing system for importing, validating, and approving employee health-benefit data.", 
    contribution: "Designed the Excel ingestion pipeline, validation flow, data persistence, and cross-department approval workflow.", 
    result: "Replaced fragmented validation steps with a traceable workflow shared by HR and Accounting.", 
    stack: ["Laravel", "Vue.js", "MySQL", "Infor M3", "Excel Import"], 
    isPrivate: true, 
    caseStudy: { 
      problem: "High-volume spreadsheet data required consistent validation and coordinated review between multiple departments.", 
      solution: "Built an import pipeline that validates records against Infor M3 data before routing them through HR and Accounting approvals.", 
      challenges: "Handled row-level validation, actionable import feedback, data integrity, and state transitions across department ownership.", 
      impact: "Made benefit processing more consistent, reviewable, and less dependent on manual spreadsheet checks."
    } 
  },
  { 
    id: "manna-app", 
    title: "Manna Bible Reading Tracker", 
    company: "Personal Project", 
    period: "Jan 2026", 
    category: "Full Stack", 
    summary: "An installable reading-progress tracker designed for quick, distraction-free daily use.", 
    contribution: "Designed and developed the responsive PWA and its local persistence model.", 
    result: "Delivers an app-like experience without accounts, a backend, or a network dependency.", 
    stack: ["TypeScript", "React", "PWA", "Local Storage"], 
    isPrivate: false, 
    link: "https://my-manna-app.vercel.app/" 
  },
  { 
    id: "bright-walk", 
    title: "Bright Walk", 
    company: "Linkd Solutions", 
    period: "Apr 2026", 
    category: "IoT", 
    summary: "An assistive mobility prototype that detects obstacles and provides visibility and emergency-alert features.", 
    contribution: "Designed the device behavior and built the working electronics and embedded control prototype.", 
    result: "Combined obstacle detection, a flashlight, and a pull-activated buzzer in one accessible device concept.", 
    stack: ["Arduino Micro", "C++", "Sensors", "Embedded Systems"], 
    isPrivate: false, 
    link: "https://github.com/theJeremiahManalang/bright-walk-device" 
  },
  { 
    id: "keynergy",  
    title: "Keynergy", 
    company: "Adamson University", 
    period: "Jan – May 2025", 
    category: "IoT", 
    summary: "A connected input system that streams physical key-press data to a real-time desktop visualization.", 
    contribution: "Architected the Python/Firebase data pipeline and developed the C# visualization interface.", 
    result: "Demonstrated low-latency synchronization between embedded hardware, cloud data, and desktop software.", 
    stack: ["Python", "C#", "Firebase", "Raspberry Pi Pico W"], 
    isPrivate: false, 
    link: "https://github.com/theJeremiahManalang/keynergy-ui" 
  },
  { 
    id: "uniform-detection", 
    title: "Uniform Detection & Smart Gate", 
    company: "Adamson University", 
    period: "Apr – May 2024", 
    category: "AI / Computer Vision", 
    summary: "A computer-vision prototype that checks uniform completeness and controls a physical access gate.", 
    contribution: "Trained the detection model and integrated its output with an Arduino-powered gate prototype.", 
    result: "Connected visual classification with real-world hardware control in a complete proof of concept.", 
    stack: ["Python", "YOLOv3", "Arduino", "C++", "Computer Vision"], 
    isPrivate: false, 
    link: "https://github.com/theJeremiahManalang/Complete-Uniform-Detection-using-YOLOv3" 
  },
  { 
    id: "mpl-data-automation", 
    title: "MPL PH Dataset Builder", 
    company: "Personal Project", 
    period: "Nov 2025", 
    category: "Automation", 
    summary: "An automated workflow that converts match statistics into a structured dataset for machine-learning experiments.", 
    contribution: "Designed the iteration, extraction, normalization, and spreadsheet persistence workflow.", 
    result: "Turned repetitive match-by-match collection into a reusable automated pipeline.", 
    stack: ["n8n", "Google Sheets", "Web Scraping", "Data Pipeline"], 
    isPrivate: false, 
    link: "https://github.com/theJeremiahManalang/mpl-ph-s16-ai-dataset-builder" 
  },
];

export const profile = { 
  name: "Jeremiah Manalang", 
  title: "Systems Developer & Computer Engineer", 
  tagline: "I build enterprise systems, full-stack applications, automations, and connected hardware solutions.", 
  location: "Manila, Philippines", status: "Systems Developer at Wilcon Depot, Inc.", 
  email: "engr.jeremiah.m@gmail.com", 
  company: "Wilcon Depot, Inc.", 
  resumeUrl: "/data/pdf/jeremiah_manalang_cv_v2.pdf", 
  linkedin: "https://www.linkedin.com/in/jeremiah-manalang/", 
  github: "https://github.com/theJeremiahManalang", 
  instagram: "https://instagram.com/mayajere_", 
  about: "I work across Laravel, Vue.js, Next.js, TypeScript, backend integrations, and embedded systems—turning operational problems into reliable software used in the real world.", 
  stats: [{ value: "3+", label: "Years Building Software", sub: "Enterprise, web & embedded" }, { value: "110+", label: "Branches Supported", sub: "Enterprise operations" }, { value: "500+", label: "Users Served", sub: "Business & organization scale" }] };

export const experience = [
  { 
    id: "wilcon", 
    period: "Dec 2025 – Present", 
    role: "Systems Developer",
    company: "Wilcon Depot, Inc.", 
    type: "Full-time · On-site", 
    location: "Quezon City, Philippines", 
    bullets: [
      "Enabled offline inventory counting for **110+ branches** with IndexedDB, automatic synchronization, and IP-based data scoping.",
      "Built role-based approval flows that reconcile inventory counts against Infor M3 data at each approval stage.",
      "Automate inventory, approvals, and reporting with Laravel and Vue.js. Currently building health benefits processing for employees nationwide, covering Maxicare and other expenses."
    ], 
    stack: ["Laravel", "PHP", "Vue.js", "MySQL", "Infor M3", "REST APIs", "IndexedDB"] 
  },
  {
    id: "devcon-manila",
    period: "Jul 2026 - Present",
    role: "Frontend Developer",
    company: "DEVCON Manila",
    type: "Technology Office",
    location: "Manila, Philippines",
    bullets: [
      "Lead UI/UX and workflow design for **Built in Manila**.",
    ],
    stack: [],
  },
  { 
    id: "aboitiz-foods", 
    period: "Jan 2025 – Mar 2025", 
    role: "Software Developer Intern", 
    company: "Aboitiz Foods Group", 
    type: "Internship · Hybrid", 
    location: "Taguig, Philippines", 
    bullets: [
      "Reduced manual coordination with a customer-facing application for **payment requests**.",
      "Connected request submissions to Google Sheets for real-time persistence and Google Drive for secure multi-file uploads.",
      "Integrated the application with existing company processes while keeping submissions simple for external users."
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
      "Enabled operators to visualize box positioning and monitor container filling through a **3D simulation interface** built with Unity and C#.",
      "Contributed to system integration supporting logistics-process evaluation."
    ], 
    stack: ["Unity", "C#", "UI/UX", "Process Simulation"] 
  },
];

export const awards = [
  { id: "sla-osa", title: "St. Vincent de Paul Student Leadership Award — Rank 9", company: "Adamson University", fullcompany: "Adamson University — Office of Student Affairs", period: "Apr 2025", image: "/images/awards/stvincentdepaulaward.jpg", description: ["Recognized for **sustained excellence in student leadership and organizational impact** across the 2024–2025 graduating class."], isPrivate: true },
  { id: "cpe-breadboard-2023", title: "CpEntellihente v5.0 Breadboarding Competition — Champion", company: "ACOES", fullcompany: "Adamson Computer Engineering Society", period: "Nov 2023", image: "/images/awards/cpebreadboard2023.jpg", description: ["Won the university breadboarding competition through practical circuit design and implementation."], isPrivate: true },
  { id: "icpep-breadboard-2023", title: "ICpEP-NCR Breadboarding Competition — 3rd Runner-Up", company: "ICpEP-NCR", fullcompany: "Institute of Computer Engineers of the Philippines — NCR", period: "Dec 2023", image: "/images/awards/icpepbreadboard2023.jpg", description: ["Placed at the regional level in a hands-on breadboard design and implementation competition."], isPrivate: true },
  { id: "sla", title: "Computer Engineering Student Leadership Award", company: "Adamson University", fullcompany: "Adamson University — Computer Engineering Department", period: "Apr 2025", image: "/images/awards/cpedeptaward.jpg", description: ["Recognized for **leadership and service** within the Computer Engineering community."], isPrivate: true },
  { id: "altruhack", title: "AltruHack Social Impact Hackathon — Finalist", company: "AdU NEST", fullcompany: "Adamson University NEST", period: "Jul 2021", image: "/images/awards/altruhack.jpg", description: ["Reached the finals with a team-developed prototype addressing a social-impact challenge."], isPrivate: true },
];

export const education = [
  { id: "adu", period: "2020 – 2025", degree: "B.S. Computer Engineering", school: "Adamson University", location: "Manila, Philippines", honor: "GWA: 1.64 · 1.00 highest", bullets: ["Ranked **9th in the St. Vincent de Paul Student Leadership Awards** for the 2024–2025 graduating class.", "Led university-wide and engineering organizations, including a sports program engaging **400+ student-athletes across eight colleges**.", "Served as Executive President of ACOES when it was recognized among the university’s **top six organizations out of 40+**."] },
  { id: "ipsa", period: "2018 – 2020", degree: "Senior High — STEM", school: "International Philippine School in Al-Khobar", location: "Al-Khobar, Saudi Arabia", honor: "With Honors", bullets: ["Developed an early interest in programming, web development, and engineering systems."] },
];

export const techStack = {
  Frontend: ["JavaScript", "TypeScript", "Vue.js", "React", "Next.js", "Tailwind CSS", "PWA"],
  Backend: ["PHP", "Laravel", "MySQL", "REST APIs"],
  "Automation & Delivery": ["Git", "GitHub", "Docker", "Cron Jobs", "Google Apps Script"],
  "Embedded & IoT": ["Arduino", "ESP32", "Raspberry Pi", "C", "C++"],
  "AI & Computer Vision": ["Python", "PyTorch", "YOLO", "Roboflow"],
};
