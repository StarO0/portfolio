import {
  BriefcaseBusiness,
  Code2,
  Database,
  FileSpreadsheet,
  GitBranch,
  Globe2,
  LayoutDashboard,
  MonitorCog,
  ServerCog,
  TerminalSquare,
  Wrench,
} from "lucide-react";

export const profile = {
  name: "Hlib Tkachenko",
  role: "Full Stack Developer / IT Specialist",
  location: "Bydgoszcz, Poland",
  email: "hlibtkachenko04@gmail.com",
  phone: "+48 536 079 982",
  github: "https://github.com/StarO0",
  resume: "/Hlib_Tkachenko_CV.pdf",
  stack:
    "React | JavaScript | TypeScript | Python | Java | SQL | MySQL | HTML5 | CSS3 | Tailwind | Git",
  summary:
    "I build full stack web applications, practical automations, and business-focused tools. My background combines React interfaces, Python data workflows, Java, SQL, and hands-on IT support for real teams.",
};

export const highlights = [
  "Production web application practice at eMenager.pl",
  "Python automation for Excel reports and spreadsheet workflows",
  "Full stack mindset across UI, APIs, databases, and internal CRM development",
];

export const skills = [
  { name: "React.js", icon: Code2, projectUrl: "" },
  { name: "JavaScript ES6+", icon: TerminalSquare, projectUrl: "" },
  { name: "HTML5", icon: Globe2, projectUrl: "" },
  { name: "CSS3 / Grid / Flexbox", icon: LayoutDashboard, projectUrl: "" },
  { name: "Tailwind CSS", icon: Wrench, projectUrl: "" },
  { name: "Python", icon: FileSpreadsheet, projectUrl: "" },
  { name: "Java", icon: ServerCog, projectUrl: "" },
  { name: "SQL / MySQL", icon: Database, projectUrl: "" },
  { name: "REST / Fetch API", icon: MonitorCog, projectUrl: "" },
  { name: "Git / GitHub", icon: GitBranch, projectUrl: "" },
  { name: "Excel Automation", icon: FileSpreadsheet, projectUrl: "" },
  { name: "Agile / Scrum", icon: BriefcaseBusiness, projectUrl: "" },
];

export const projects = [
  {
    title: "Internal CRM Development",
    type: "Web Development",
    description:
      "Worked on production web application features and maintenance for an internal CRM environment during a Web Developer internship.",
    tech: ["React", "JavaScript", "HTML", "CSS", "Agile"],
    accent: "crm",
    githubUrl: "#",
  },
  {
    title: "Excel Automation Toolkit",
    type: "Automation",
    description:
      "Created Python scripts and advanced spreadsheet formulas to process, analyze, and report business data more efficiently.",
    tech: ["Python", "openpyxl", "pandas", "Excel"],
    accent: "automation",
    githubUrl: "#",
  },
  {
    title: "Responsive Portfolio Interface",
    type: "Full Stack",
    description:
      "A polished responsive portfolio focused on clear project storytelling, animated hero visuals, direct contact paths, and scalable React structure.",
    tech: ["React", "TypeScript", "Vite", "CSS"],
    accent: "portfolio",
    githubUrl: "#",
  },
  {
    title: "REST Data Dashboard Concept",
    type: "Web Application",
    description:
      "A dashboard concept for fetching, presenting, and filtering data through REST and Fetch API patterns.",
    tech: ["JavaScript", "REST API", "SQL", "Responsive UI"],
    accent: "dashboard",
    githubUrl: "#",
  },
];

export const experience = [
  {
    role: "Web Developer Intern",
    company: "eMenager.pl",
    location: "Bydgoszcz",
    period: "2026",
    points: [
      "Contributed to web application development and maintenance in a production environment.",
      "Worked with HTML, CSS, JavaScript, React, and full stack development workflows.",
      "Collaborated with a development team using Agile/Scrum and participated in code review.",
    ],
  },
  {
    role: "Technical Support, Automation & IT",
    company: "Symag",
    location: "Bydgoszcz",
    period: "2025",
    points: [
      "Automated Excel workflows with Python libraries including openpyxl and pandas.",
      "Built scripts for spreadsheet data processing and analysis.",
      "Supported employees with MS Office tools and documented procedures for end users.",
    ],
  },
];

export const languages = ["Ukrainian C1", "Russian C1", "Polish B2", "English B2"];
