// All site content lives here. Edit this file to update the portfolio.

export const USER = {
  name: "Udit Maurya",
  firstName: "Udit",
  avatar: "/avatar.jpg",
  location: "Varanasi, Uttar Pradesh, India",
  email: "uditmaurya2003@gmail.com",
  role: "Software & ML Engineer",
  taglines: [
    "Building AI agent evaluation systems",
    "Training models that hold up on messy data",
    "Shipping full-stack apps end-to-end",
    "Bridging AI and hardware",
    "Turning sensors into dashboards",
  ],
  socials: [
    { name: "GitHub", href: "https://github.com/udit1567", icon: "github" },
    { name: "LinkedIn", href: "https://linkedin.com/in/udit1567", icon: "linkedin" },
    { name: "X", href: "https://x.com/uditmaurya2003", icon: "x" },
    { name: "Instagram", href: "https://instagram.com/circuit_forge", icon: "instagram" },
  ],
} as const

export const SITE = {
  title: "Udit Maurya",
  description:
    "Udit Maurya — Software & ML Engineer. Software Engineering Intern at CopperPilot, student at IIT Madras and MMMUT Gorakhpur.",
  url: "https://uditmaurya-dev.vercel.app",
}

export type Experience = {
  company: string
  title: string
  type: string
  location: string
  from: string
  to?: string
  points: string[]
  skills: string[]
  href?: string
  defaultOpen?: boolean
}

export const EXPERIENCE: Experience[] = [
  {
    company: "CopperPilot",
    title: "Software Engineering Intern",
    type: "Internship",
    location: "Houston, TX, USA",
    from: "Jun 2026",
    href: "https://copperpilot.ai",
    defaultOpen: true,
    points: [
      "Developed a benchmarking and regression-testing framework in Node.js to evaluate AI agents on PCB design tasks, running each case against real PCB project fixtures and comparing the output to a reference expected project.",
      "Contributed to agent evaluation and orchestration systems combining deterministic JavaScript checks with LLM-based scoring, producing per-case reports covering scores, tool usage, token usage, and timeouts.",
    ],
    skills: ["Node.js", "JavaScript", "LLM Evaluation", "AI Agents", "PCB Design"],
  },
]

export type Project = {
  title: string
  category: string
  tags: ("SWE" | "ML")[]
  description: string
  points: string[]
  stack: string[]
  github: string
  live?: string
  highlight?: string
  /** Screenshot shown in the card thumbnail (path under /public). Falls back to a styled placeholder. */
  image?: string
  /** Optional night-theme screenshot; used instead of `image` in dark mode. */
  imageDark?: string
}

export const PROJECTS: Project[] = [
  {
    title: "SmartHive V2",
    category: "IoT Dashboard",
    tags: ["SWE", "ML"],
    description:
      "Full-stack IoT monitoring platform where ESP32/ESP8266 nodes stream 8 live sensor channels to a configurable dashboard, with YOLOv8 detection built in.",
    points: [
      "Built and deployed (Docker, Render) a platform where ESP32/ESP8266 nodes stream eight sensor channels (temperature, humidity, soil moisture, air quality, gas) over HTTPS to value, gauge, and chart widgets.",
      "Designed a Flask + SQLAlchemy REST API with dual auth: JWT bearer tokens with auto-refresh for browsers and per-device tokens for firmware.",
      "Integrated YOLOv8 object and leaf-disease detection across webcam, image-upload, and remote MJPEG streams, with lazy model loading to keep startup and memory cost low.",
    ],
    stack: ["Vue 3", "Flask", "SQLite", "Docker", "YOLOv8"],
    github: "https://github.com/udit1567/SmartHive-V2",
    live: "https://smarthive-v2.onrender.com/#/",
    image: "/projects/smarthive.jpg",
    highlight: "8 live sensor channels",
  },
  {
    title: "Music Genre Classification",
    category: "Audio Deep Learning",
    tags: ["ML"],
    description:
      "10-genre classifier for noisy 30-second mashup clips, deployed as a Gradio app on Hugging Face Spaces.",
    points: [
      "Classifies 30-second “messy mashup” clips with overlapping vocal, drum, bass, and instrument stems under heavy background noise.",
      "Training pipeline with on-the-fly stem mixing, ESC-50 noise injection at varying SNR, time shifting, volume scaling, and SpecAugment on Mel-spectrograms.",
      "Benchmarked LightGBM on MFCCs and a CNN–BiLSTM (both ~90%) against a fine-tuned Audio Spectrogram Transformer, which reached ~93% validation accuracy.",
    ],
    stack: ["Python", "PyTorch", "Librosa", "AST", "Gradio"],
    github: "https://github.com/udit1567",
    live: "https://huggingface.co/spaces/udit789/DL-23f2002974-space-t12026",
    image: "/projects/music-genre-light.jpg",
    imageDark: "/projects/music-genre-dark.jpg",
    highlight: "~93% val. accuracy",
  },
  {
    title: "Placement Portal",
    category: "Full-Stack Web App",
    tags: ["SWE"],
    description:
      "Campus recruitment platform with role-based access for admins, companies, and students, replacing spreadsheet and email coordination.",
    points: [
      "Role-based access for Admins, Companies, and Students.",
      "Approval workflows for companies and placement drives, eligibility-checked applications, and status tracking through a Flask REST API documented with OpenAPI.",
      "Redis caching to cut repeated DB reads, plus Celery + Celery Beat workers for scheduled and async jobs, with email flows tested via MailHog.",
    ],
    stack: ["Flask", "Vue.js", "SQLite", "Redis", "Celery", "Bootstrap"],
    github: "https://github.com/udit1567",
    highlight: "3 user roles",
  },
  {
    title: "Cinema Audience Forecasting",
    category: "Time-Series Regression",
    tags: ["ML"],
    description:
      "Forecasts daily cinema audience counts by merging two booking systems with theater and calendar data, using recursive LightGBM forecasting.",
    points: [
      "Merged BookNow and CinePOS records with theater metadata and calendar data through an ID-mapping table.",
      "Engineered lag features (1–21 days), rolling mean/std (7/14/21-day windows), exponentially weighted means, and an Indian holiday indicator.",
      "Tuned LightGBM scored 0.494 on validation, ahead of XGBoost (0.491), Ridge (0.485), and Random Forest (0.453); recursive forecasting avoids leakage over the test horizon.",
    ],
    stack: ["Python", "LightGBM", "XGBoost", "scikit-learn", "Pandas"],
    github: "https://github.com/udit1567/Cinema-Audience-Forecasting-challenge",
    highlight: "0.494 val. score",
  },
]

export const TECH_STACK: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Python", "JavaScript", "SQL", "Java", "C"] },
  {
    group: "Backend & Web",
    items: ["Node.js", "Flask", "FastAPI", "Vue.js", "SQLAlchemy", "Celery", "Redis", "REST APIs", "JWT", "OpenAPI"],
  },
  {
    group: "ML & Data",
    items: ["PyTorch", "scikit-learn", "LightGBM", "XGBoost", "Librosa", "torchaudio", "NumPy", "Pandas", "Matplotlib", "YOLOv8", "Gradio"],
  },
  {
    group: "Tools & Platforms",
    items: ["Git", "Docker", "Linux", "Jupyter", "SQLite", "Hugging Face Spaces"],
  },
]

export const EDUCATION = [
  {
    school: "Indian Institute of Technology Madras",
    degree: "B.S. in Data Science and Applications",
    period: "2023 – 2027",
    location: "Chennai, Tamil Nadu",
    score: "CGPA 8.37",
  },
  {
    school: "Madan Mohan Malaviya University of Technology",
    degree: "B.Tech in Electronics & Communication Engineering (IoT)",
    period: "2023 – 2027",
    location: "Gorakhpur, Uttar Pradesh",
    score: "CGPA 8.98",
  },
]

export const ACHIEVEMENTS = [
  {
    title: "IIT BHU Technex — IOMATIC 2025",
    detail: "Secured 2nd rank",
    period: "2025",
    location: "Varanasi, Uttar Pradesh",
  },
  {
    title: "circuit_forge on Instagram",
    detail:
      "AI + hardware technical content creator. Grew a community of 23,000+ followers with content on AI-powered hardware, robotics, and intelligent automation.",
    period: "2023 – Present",
    location: "Online",
    href: "https://instagram.com/circuit_forge",
  },
]
