import { Icons } from "@/components/icons";
import { FilePen, FolderKanban, HomeIcon } from "lucide-react";

export const DATA = {
  name: "Arjun Vijay Prakash",
  personalBrand: "ArjunCodess",
  initials: "ArjunCodess",
  url: "https://arjuncodess.is-a.dev",
  location: "Lucknow, Uttar Pradesh, India",
  locationLink: "https://www.google.com/maps/place/lucknow",
  description:
    "I'm a researcher and developer working on neuro-symbolic and interpretable AI for healthcare, genomics, and space debris monitoring.",
  summary:
    "I'm Arjun, a 17-year-old full-stack developer from India. I taught myself to code because I wanted to build stuff, and now I can't stop. I mostly work with Next.js and TypeScript, but I've also gotten into research, with papers accepted at a few venues. I also won **first prize at Xavier University's AI Vulnerability Challenge** and was selected for **YC Startup School India (8% acceptance rate)**. I write about what I'm learning on DEV.to, now with **35000+ followers and 420,000+ views**, which has been a great way to think through problems and help others along the way. Outside of coding, I write about life on Medium through **[\"chain reaction.\"](https://arjunwritess.medium.com/list/chain-reaction-575bef231dc9)** and **[\"to my love.\"](https://arjunwritess.medium.com/list/to-my-love-758949c73be0)**. I'm also **CTO at Pilot** and an **associate editor at Synthica**, so there's usually something to build or a paper to read.",
  avatarUrl: "/me.jpeg",
  skillGroups: [
    {
      title: "Web / App",
      skills: [
        "TypeScript",
        "JavaScript",
        "React.js",
        "Next.js",
        "Node.js",
        "PostgreSQL",
        "MongoDB",
        "Supabase",
        "Tailwind CSS",
        "Drizzle ORM",
        "Better Auth",
        "shadcn/ui",
      ],
    },
    {
      title: "AI / Data",
      skills: [
        "Python",
        "Machine Learning",
        "scikit-learn",
        "XGBoost",
        "LightGBM",
        "SHAP",
        "pandas",
        "NumPy",
        "Gemini AI",
        "Vercel AI SDK",
      ],
    },
    {
      title: "Research / Editorial",
      skills: [
        "Research Writing",
        "Peer Review",
        "Editorial Standards",
        "Technical Writing",
      ],
    },
    {
      title: "Embedded / Hardware",
      skills: [
        "ESP32",
        "Arduino C++",
        "I2C OLED",
        "Rotary Encoder",
        "DHT11",
        "MQ-135",
        "Wi-Fi / NTP",
        "Arduino",
        "Robotics",
      ],
    },
    {
      title: "Leadership / Community",
      skills: ["Team Management", "Workshop Planning", "Club Leadership"],
    },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/projects", icon: FolderKanban, label: "Projects" },
    { href: "/guestbook", icon: FilePen, label: "Guestbook" },
  ],
  cs50_images: [
    "/certificates/cs50/CS50T.png",
    "/certificates/cs50/CS50x.png",
    "/certificates/cs50/CS50xPuzzleDay2024.png",
    "/certificates/cs50/CS50xPuzzleDay2025.png",
    "/certificates/cs50/ReadyPlayer50.png",
  ],
  fcc_images: [
    "/certificates/fcc/FrontendDevelopmentLibraries.png",
    "/certificates/fcc/CollegeAlgebraWithPython.png",
    "/certificates/fcc/ResponsiveWebDesign.png",
  ],
  contact: {
    email: "arjunv.prakash12345@gmail.com",
    tel: "+91 8601404303",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/ArjunCodess",
        icon: Icons.github,

        navbar: true,
      },
      X: {
        name: "X",
        url: "https://x.com/ArjunCodess",
        icon: Icons.x,

        navbar: true,
      },
      "dev.to": {
        name: "DevTo",
        url: "https://dev.to/arjuncodess",
        icon: Icons.devto,

        navbar: true,
      },
      Medium: {
        name: "Medium",
        url: "https://medium.com/@arjunwritess",
        icon: Icons.medium,

        navbar: true,
      },
      Leetcode: {
        name: "Leetcode",
        url: "https://leetcode.com/ArjunCodess",
        icon: Icons.leetcode,

        navbar: false,
      },
      Linktree: {
        name: "Linktree",
        url: "https://linktr.ee/arjuncodess",
        icon: Icons.linktree,

        navbar: false,
      },
      Email: {
        name: "Send Email",
        url: "mailto:arjunv.prakash12345@gmail.com",
        icon: Icons.email,

        navbar: true,
      },
    },
  },
  work: [
    {
      company: "The Tiny Intelligence Lab",
      title: "Founder",
      logoUrl: "/tiny-intelligence-lab.png",
      logoClassName: "scale-[2.2]",
      badges: undefined,
      start: undefined,
      end: "Present",
      description: [
        "**Building small AI systems that learn the structure of difficult problems across science, reasoning, and intelligence.**",
        "I built and released Opal v1, our first model.",
        "[Lab website](https://thetinyintelligencelab.vercel.app) · [Opal v1 release](https://thetinyintelligencelab.vercel.app/blog/opal-v1) · [Hugging Face](https://huggingface.co/TheTinyIntelLab) · [GitHub](https://github.com/TheTinyIntelLab)",
      ].join("\n\n"),
    },
    {
      company: "Synthica",
      badges: ["Peer Review", "Remote", "Editorial"],
      location: "Remote",
      title: "Associate Editor, Computer Science",
      logoUrl: "/synthica.jpg",
      start: "May 2026",
      end: "Present",
      description:
        "Selected as Associate Editor for Synthica Journal after a competitive review process of over 400 applications, with only 47 associate editors chosen across 8 categories. Reviewing and evaluating computer science research submissions, maintaining editorial standards, and contributing to the peer review process while collaborating with the Synthica Editorial Team to advance open-access academic publishing in computer science research.",
    },
    {
      company: "City Montessori School",
      badges: ["HackSpace", "On-site", "Leadership"],
      location: "On-site",
      title: "Vice President, HackSpace",
      logoUrl: "/cms.jfif",
      start: "May 2026",
      end: "Present",
      description:
        "Leading HackSpace, a student-run technology club at City Montessori School focused on hands-on learning in software development and hardware innovation. Organising workshops, projects, and collaborative sessions across app development, web programming, game development, Arduino, robotics, and 3D modelling.",
    },
    {
      company: "Pilot",
      badges: ["Open Source", "Building in Public", "Startup"],
      location: "Remote",
      title: "Chief Technology Officer (CTO)",
      logoUrl: "/pilot.png",
      start: "July 2025",
      end: "Present",
      description:
        "Leading development of [Pilot](https://pilot-ops.vercel.app/), an AI-powered Instagram automation platform for creators. Architected full-stack application using Next.js, React, Node.js, PostgreSQL, Instagram API, and Gemini API. Building in public with transparent, open-source approach. [Pilot on GitHub](https://github.com/getpilot)",
    },
    {
      company: "Technical Writer",
      badges: ["$2,450 Earned", "35000+ followers", "420K+ Views"],
      location: "Remote",
      title: "Freelance Technical Writer",
      logoUrl: "/devto.svg",
      start: "July 2025",
      end: "Present",
      description:
        "Built a following of 35000+ followers and 420,000+ views on [DEV.to](https://dev.to/arjuncodess). Earned $2,450 in total through technical writing, including $1,375 in 2025 alone—my first $1K earned as a 16-year-old. Won $500 in the [Runner H AI Challenge](https://dev.to/devteam/congrats-to-the-runner-h-ai-agent-prompting-challenge-winners-3aap). Created educational content on web development, AI, and programming.",
    },
  ],
  education: [
    {
      school: "City Montessori School",
      href: "https://cmseducation.org/",
      degree: "High School (11th & 12th Grade), ISC Board",
      logoUrl: "/cms.jfif",
      start: "Apr 2026",
      end: "Apr 2028",
      description:
        "Pursuing the ISC (Class 11-12) curriculum with a focus on Artificial Intelligence, Mathematics, Physics, and Chemistry. Completed ICSE (Class 10) with a Board Score of 95.4%.",
    },
    {
      school: "Lodha Genius - Ashoka University Programme",
      href: "https://www.lodhageniusprogramme.com/",
      degree: "Selected for the LG-AUP 2026 cohort (Science Track)",
      logoUrl: "/lodha-genius.png",
      start: "May 2026",
      end: "June 2026",
      description:
        "Fully funded residential [Lodha Genius Programme](https://www.lodhageniusprogramme.com/) at Ashoka University run with the Lodha Foundation. On campus from May 16 to June 15, 2026, studying advanced science, math, and research with world-class faculty while collaborating with a highly selective cohort from across India.",
    },
  ],
  acceptedPapers: [
    {
      title:
        "Testing Freeway Detector Outages, Reporting Delays with Archived Traffic Data",
      project: "CREST",
      slug: "isfo-2027",
      href: "https://github.com/ArjunCodess/CREST",
      dates: "25–28 May 2027",
      description:
        "[ISFO 2027](https://itsaustralia-its-australia-5th-isfo.eventsairsite.com/) is the 5th International Symposium on Freeway and Tollway Operations, the global forum where operators, engineers, and researchers compare how they run the busiest freeways and tollways. The series has met since 2006, in Athens, Honolulu, Berlin, and Vienna, and this edition is the first in Australia. ITS Australia and the Transportation Research Board co-host it at the Melbourne Convention and Exhibition Centre, under TRB's ACP20 Freeway Operations committee.\n\n**Abstract accepted for a speaker presentation** in the Technological Innovations theme. The project code is in [CREST](https://github.com/ArjunCodess/CREST).",
    },
    {
      title: "Separating Supervisor Publication Requests from Enforced Outcomes",
      project: "SEAL",
      slug: "agentverify-2027",
      href: "https://github.com/ArjunCodess/SEAL",
      dates: "25 April 2027",
      description:
        "[AGENTVERIFY 2027](https://agentverify2027.github.io/) is the 1st International Workshop on Infrastructure for Trustworthy Software Agents, co-located with ICSE 2027 in Dublin. It covers the safety, reliability, and verification of agentic AI systems. In its first edition, 39 of 57 valid submissions were accepted, each after three reviews.\n\n**Accepted for publication and presentation.** The project code is in [SEAL](https://github.com/ArjunCodess/SEAL).",
    },
    {
      title:
        "Dynamic Evidential Routing: An Auditable Neurosymbolic Interface for Clinical Transformers Under Extreme Missingness",
      project: "NGTA",
      slug: "genai4health-2026",
      href: "https://openreview.net/forum?id=ONhXMZVkgE",
      dates: "12 December 2026",
      description:
        "[GenAI4Health @ NeurIPS 2026](https://genai4health.github.io/2026-NeurIPS/) is the Third Workshop on GenAI for Health, held in Sydney during the 40th Conference on Neural Information Processing Systems. It follows the workshops at NeurIPS 2024 and NeurIPS 2025, and brings machine learning researchers together with clinicians on generative AI that can be used safely in care. This edition adds a track on ambient, conversational, and embodied systems.\n\n**Accepted to the workshop.** OpenReview submission [45](https://openreview.net/forum?id=ONhXMZVkgE). The project code is in [NGTA](https://github.com/ArjunCodess/NGTA).",
    },
    {
      title:
        "Dynamic Evidential Routing: A Neurosymbolic Transformer Interface for Calibrated Clinical Prediction Under Extreme Missingness",
      project: "NGTA",
      slug: "nesy-2026",
      href: "https://openreview.net/forum?id=KE2aEix0TH",
      dates: "1–4 September 2026",
      description:
        "[NeSy 2026](https://2026.nesyconf.org/) is the 20th International Conference on Neurosymbolic Learning and Reasoning, held in Lisbon at the Faculty of Sciences of the University of Lisbon. It is the annual meeting of the Neurosymbolic Learning and Reasoning Association, and the longest-running venue in neurosymbolic AI, every year since 2005. The conference is where the field presents work that joins neural learning with symbolic reasoning.\n\n**Accepted for a poster presentation.** OpenReview submission [141](https://openreview.net/forum?id=KE2aEix0TH). The project code is in [NGTA](https://github.com/ArjunCodess/NGTA).",
    },
  ],
  projects: [
    {
      title: "CREST",
      href: "https://github.com/ArjunCodess/CREST",
      dates: "2026",
      active: true,
      category: "Research",
      featured: true,
      lead: true,
      description:
        "**Abstract accepted for a speaker presentation** at [ISFO 2027](https://itsaustralia-its-australia-5th-isfo.eventsairsite.com/). CREST reconstructs missing freeway measurements, predicts short-horizon queues, and estimates path flows from sparse counts.",
      technologies: ["Python", "Traffic Estimation", "Research"],
      links: [
        {
          type: "Source Code",
          href: "https://github.com/ArjunCodess/CREST",
          icon: <Icons.github className="size-3" />,
        },
      ],
    },
    {
      title: "SEAL",
      href: "https://github.com/ArjunCodess/SEAL",
      dates: "2026",
      active: true,
      category: "Research",
      featured: true,
      description:
        "**Accepted for publication and presentation** at [AGENTVERIFY 2027](https://agentverify2027.github.io/), an ICSE 2027 workshop. Controlled study of LLM supervisors that separates what a model asks to publish from what a code gate actually lets through, across four kinds of evidence and 960 scheduled episodes.",
      technologies: ["Python", "LLM Evaluation", "Agent Oversight", "Research"],
      links: [
        {
          type: "Source Code",
          href: "https://github.com/ArjunCodess/SEAL",
          icon: <Icons.github className="size-3" />,
        },
      ],
    },
    {
      title: "HYDRA-ccRCC",
      href: "https://github.com/ArjunCodess/HYDRA-ccRCC",
      dates: "2026",
      active: true,
      category: "Research",
      featured: true,
      description:
        "**Planned submission to Bioinformatics Advances.** Reproducible ccRCC transcriptomics research that tests which gene associations survive external cohorts, clinical adjustment, and held-out evaluation. Reports the limits of prognostic claims alongside the evidence.",
      technologies: ["R", "Transcriptomics", "Survival Analysis"],
      links: [
        {
          type: "Source Code",
          href: "https://github.com/ArjunCodess/HYDRA-ccRCC",
          icon: <Icons.github className="size-3" />,
        },
      ],
    },
    {
      title: "PSYCON",
      href: "https://github.com/ArjunCodess/PSYCON",
      dates: "2026",
      active: true,
      category: "Research",
      featured: false,
      description:
        "**Submitted to IRIS National Fair 2026-27.** Research prototype for studying communication in group discussions, combining speaker diarization, transcription, and a versioned behavioral rubric with evidence that reviewers can trace back to the recording.",
      technologies: ["Python", "Diarization", "Behavioral Research"],
      links: [
        {
          type: "Source Code",
          href: "https://github.com/ArjunCodess/PSYCON",
          icon: <Icons.github className="size-3" />,
        },
      ],
    },
    {
      title: "candlestick",
      href: "https://candlestick-sh.vercel.app/",
      dates: "2026",
      active: true,
      category: "Full stack",
      featured: false,
      description:
        "Stock research app with watchlists, price-target alerts, daily email digests, and AI-assisted analysis alongside charts and company fundamentals.",
      technologies: ["TypeScript", "AI", "Financial Data"],
      links: [
        {
          type: "Source Code",
          href: "https://github.com/ArjunCodess/candlestick",
          icon: <Icons.github className="size-3" />,
        },
      ],
    },
    {
      title: "PRISM",
      href: "https://github.com/ArjunCodess/PRISM",
      dates: "2026",
      active: true,
      category: "Research",
      featured: true,
      description:
        "**Submitted to Advances in Space Research.** Forecasts reported conjunction risk 48 hours before closest approach, using ESA event data and controlled simulations to evaluate forecasting accuracy and conformal uncertainty estimates. Includes an explainable interactive exhibit for exploring the original model predictions.",
      technologies: [
        "Python",
        "FastAPI",
        "Next.js",
        "Conformal Prediction",
        "Space Debris",
      ],
      links: [
        {
          type: "Source Code",
          href: "https://github.com/ArjunCodess/PRISM",
          icon: <Icons.github className="size-3" />,
        },
      ],
    },
    {
      title: "MEN2 Predictor",
      href: "https://huggingface.co/spaces/arjuncodess/men2-predictor",
      dates: "2025",
      active: true,
      category: "Research",
      featured: false,
      description:
        "**INSEF Regional Fair Bronze Prize Winner.** Medical ML benchmark for medullary thyroid carcinoma status in RET carriers. XGBoost reaches 93.3% sensitivity and 83.3% accuracy on real data from 149 carriers across 10 studies (14 RET variants).",
      technologies: [
        "Python",
        "Machine Learning",
        "Medical AI",
        "Research",
        "scikit-learn",
        "Gradio",
      ],
      links: [
        {
          type: "HuggingFace Space",
          href: "https://huggingface.co/spaces/arjuncodess/men2-predictor",
          icon: <Icons.huggingface className="size-3" />,
        },
        {
          type: "Source Code",
          href: "https://github.com/ArjunCodess/men2-predictor",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/men2-predictor.png",
    },
    {
      title: "NGTA",
      href: "https://github.com/ArjunCodess/NGTA",
      dates: "2026",
      active: true,
      category: "Research",
      featured: true,
      description:
        "**Accepted to the workshop** at [GenAI4Health @ NeurIPS 2026](https://genai4health.github.io/2026-NeurIPS/), and **accepted for a poster presentation** at [NeSy 2026](https://2026.nesyconf.org/). NARS-guided Transformer attention for clinical prediction under extreme missingness, feeding revised symbolic confidence back into attention.",
      technologies: [
        "Python",
        "Machine Learning",
        "Research",
        "Medical AI",
        "Transformers",
        "NARS",
        "TeX",
      ],
      links: [
        {
          type: "Source Code",
          href: "https://github.com/ArjunCodess/NGTA",
          icon: <Icons.github className="size-3" />,
        },
      ],
    },
    {
      title: "MINTS",
      href: "https://github.com/ArjunCodess/MINTS",
      dates: "2026",
      active: true,
      category: "Research",
      featured: true,
      description:
        "**Submitted to GLBIO 2027.** Research project on mechanistic interpretability for nucleotide transformers. Tests whether genomic transformer circuits implement biological motif detectors using probes, QK/OV analysis, patching, and SAE feature search.",
      technologies: [
        "Python",
        "Machine Learning",
        "Research",
        "Genomics",
        "Mechanistic Interpretability",
        "Transformers",
        "TeX",
      ],
      links: [
        {
          type: "Source Code",
          href: "https://github.com/ArjunCodess/MINTS",
          icon: <Icons.github className="size-3" />,
        },
      ],
    },
    {
      title: "Analyzr",
      href: "https://getanalyzr.vercel.app",
      dates: "2024",
      active: true,
      category: "Full stack",
      featured: true,
      description:
        "**200+ Product Hunt upvotes, 31 GitHub stars.** Free, open-source analytics requiring just one line of code. Built-in Discord notifications and real-time tracking for any website.",
      technologies: [
        "Next.js",
        "TypeScript",
        "Supabase",
        "Tailwind CSS",
        "shadcn/ui",
        "Analytics",
      ],
      links: [
        {
          type: "Live Website",
          href: "https://getanalyzr.vercel.app",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source Code",
          href: "https://github.com/ArjunCodess/analyzr",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/analyzr.png",
    },
    {
      title: "WebCrawlAI",
      href: "https://webcrawlai.onrender.com/",
      dates: "2024",
      active: true,
      category: "Full stack",
      featured: true,
      description:
        "**119 GitHub stars.** AI-powered web scraping platform using Gemini AI. Handles dynamic content, CAPTCHAs, and provides clean JSON output.",
      technologies: [
        "Python",
        "Flask",
        "Selenium",
        "Thordata",
        "Gemini AI",
        "BeautifulSoup",
        "Tailwind CSS",
        "Web Scraping",
      ],
      links: [
        {
          type: "Live Website",
          href: "https://webcrawlai.onrender.com/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source Code",
          href: "https://github.com/ArjunCodess/WebCrawlAI",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/webcrawlai.png",
    },
    {
      title: "ChemistryCheck",
      href: "https://chemistrycheck.vercel.app",
      dates: "2025",
      active: true,
      category: "Full stack",
      featured: true,
      description:
        "AI-powered chat analysis tool with RAG chatbot. Upload WhatsApp, Telegram, or Instagram exports and chat with an AI that has full context of your conversation. Get insights into communication patterns, relationship dynamics, and potential red flags.",
      technologies: [
        "Next.js",
        "TypeScript",
        "Drizzle ORM",
        "Gemini AI",
        "RAG",
        "Tailwind CSS",
        "Better Auth",
      ],
      links: [
        {
          type: "Live Website",
          href: "https://chemistrycheck.vercel.app",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source Code",
          href: "https://github.com/ArjunCodess/chemistrycheck",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/chemistrycheck.png",
    },
    {
      title: "FlashReels",
      href: "https://flashreels.vercel.app",
      dates: "2025",
      active: true,
      category: "Full stack",
      featured: true,
      description:
        "AI-powered video creation platform. Generate professional reels with just a topic — AI handles script, images, voiceover (Edge TTS), and captions (Deepgram) automatically using Remotion.",
      technologies: [
        "Next.js",
        "TypeScript",
        "Remotion",
        "Gemini AI",
        "Fal.ai",
        "Edge TTS",
        "Deepgram",
        "Clerk",
        "Video AI",
      ],
      links: [
        {
          type: "Live Website",
          href: "https://flashreels.vercel.app",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source Code",
          href: "https://github.com/ArjunCodess/FlashReels",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/flashreels.png",
    },
    {
      title: "audion",
      href: "https://audion-audio-cnn.vercel.app",
      dates: "2026",
      active: true,
      category: "Full stack",
      featured: false,
      description:
        "ML-first audio classification project with a CNN training pipeline and Next.js inference visualizer. Upload audio and inspect predictions, waveforms, spectrograms, and convolutional feature maps.",
      technologies: [
        "Python",
        "PyTorch",
        "Audio ML",
        "Modal",
        "FastAPI",
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
      ],
      links: [
        {
          type: "Live Website",
          href: "https://audion-audio-cnn.vercel.app",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source Code",
          href: "https://github.com/ArjunCodess/audion",
          icon: <Icons.github className="size-3" />,
        },
      ],
    },
    {
      title: "AstroScope",
      href: "https://astroscope.streamlit.app/",
      dates: "2024",
      active: true,
      category: "Others",
      featured: false,
      description:
        "Interactive dashboard visualizing near-Earth asteroid data from NASA's NeoWs API. Shows asteroid sizes, velocities, miss distances, and hazard levels.",
      technologies: ["Python", "Streamlit", "NASA API", "Data Visualization"],
      links: [
        {
          type: "Live Dashboard",
          href: "https://astroscope.streamlit.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source Code",
          href: "https://github.com/ArjunCodess/astroscope",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/astroscope.png",
    },
    {
      title: "Storyblok MCP",
      href: "https://github.com/ArjunCodess/storyblok-mcp",
      dates: "2025",
      active: true,
      category: "Others",
      featured: false,
      description:
        "DEV.to Challenge Entry. Connect AI tools to Storyblok instantly — use natural language to manage your CMS. Built for the Storyblok Headless CMS Challenge.",
      technologies: [
        "TypeScript",
        "JavaScript",
        "MCP Protocol",
        "Storyblok API",
      ],
      links: [
        {
          type: "Source Code",
          href: "https://github.com/ArjunCodess/storyblok-mcp",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/storyblok-mcp.png",
    },
    {
      title: "VendX",
      href: "https://vendx-admin.vercel.app",
      dates: "2024",
      active: true,
      category: "Full stack",
      featured: false,
      description:
        "Full-stack e-commerce platform with admin dashboard and storefront. Manage products, categories, colors, sizes, and orders.",
      technologies: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Drizzle ORM",
        "Neon",
        "shadcn/ui",
        "Clerk",
        "E-commerce",
      ],
      links: [
        {
          type: "Admin Dashboard",
          href: "https://vendx-admin.vercel.app",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Store",
          href: "https://vendx-store.vercel.app",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/vendx.png",
    },
    {
      title: "Starfall",
      href: "https://starfall-kit.vercel.app",
      dates: "2024",
      active: true,
      category: "Others",
      featured: false,
      description:
        "**12 GitHub stars.** Neon-powered full-stack web application starter kit with Next.js, Tailwind CSS, shadcn/ui, Drizzle ORM, and Clerk auth pre-configured.",
      technologies: [
        "Next.js",
        "TypeScript",
        "Tailwind CSS",
        "Drizzle ORM",
        "Neon",
        "Clerk",
        "Starter Kit",
      ],
      links: [
        {
          type: "Live Demo",
          href: "https://starfall-kit.vercel.app",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Documentation",
          href: "https://starfall-docs.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/starfall.png",
    },
    {
      title: "TypeTheLyrics",
      href: "https://typethelyrics.vercel.app",
      dates: "2024",
      active: true,
      category: "Others",
      featured: false,
      description:
        "Practice typing skills with synchronized Spotify lyrics. Tracks WPM and accuracy with a leaderboard system.",
      technologies: [
        "Next.js",
        "TypeScript",
        "Supabase",
        "Tailwind CSS",
        "Spotify API",
        "Game",
      ],
      links: [
        {
          type: "Live Website",
          href: "https://typethelyrics.vercel.app",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/projects/typethelyrics.png",
    },
    {
      title: "TBH",
      href: "https://mytbh.vercel.app/",
      dates: "2024",
      active: true,
      category: "Full stack",
      featured: false,
      description:
        "Anonymous Q&A app with AI-powered daily prompts. Friends can ask questions, reply publicly, create threads, and keep conversations going.",
      technologies: [
        "Next.js",
        "TypeScript",
        "MongoDB",
        "Tailwind CSS",
        "NextAuth",
        "Gemini AI",
        "Social App",
      ],
      links: [
        {
          type: "Live Website",
          href: "https://mytbh.vercel.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source Code",
          href: "https://github.com/ArjunCodess/tbh",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/tbh.png",
    },
    {
      title: "SortingWiz",
      href: "https://www.youtube.com/watch?v=hjY9Ifs8L6U",
      dates: "2024",
      active: true,
      category: "Others",
      featured: false,
      description:
        "Python and Pygame-based interactive sorting algorithm visualizer. Watch Bubble Sort, Insertion Sort, Selection Sort, and Heap Sort in real-time.",
      technologies: ["Python", "Pygame", "Algorithms", "Visualization"],
      links: [
        {
          type: "Video Demo",
          href: "https://www.youtube.com/watch?v=hjY9Ifs8L6U",
          icon: <Icons.youtube className="size-3" />,
        },
        {
          type: "Source Code",
          href: "https://github.com/ArjunCodess/algorithm_visualizer_pygame",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/projects/sortingwiz.png",
    },
  ],
  personalAchievements: [
    {
      title: "ISFO 2027",
      dates: "25–28 May 2027",
      description:
        "**Abstract accepted for a speaker presentation.** [ISFO 2027](https://itsaustralia-its-australia-5th-isfo.eventsairsite.com/), the 5th International Symposium on Freeway and Tollway Operations, in Melbourne. The abstract is \"Testing Freeway Detector Outages, Reporting Delays with Archived Traffic Data.\" [CREST](https://github.com/ArjunCodess/CREST).",
    },
    {
      title: "AGENTVERIFY @ ICSE 2027",
      dates: "25 April 2027",
      description:
        "**Accepted for publication and presentation.** [AGENTVERIFY 2027](https://agentverify2027.github.io/), the 1st International Workshop on Infrastructure for Trustworthy Software Agents, co-located with ICSE 2027 in Dublin. The paper is \"Separating Supervisor Publication Requests from Enforced Outcomes.\" [SEAL](https://github.com/ArjunCodess/SEAL).",
    },
    {
      title: "GenAI4Health @ NeurIPS 2026",
      dates: "12 December 2026",
      description:
        "**Accepted to the workshop.** [GenAI4Health @ NeurIPS 2026](https://genai4health.github.io/2026-NeurIPS/), the Third Workshop on GenAI for Health, held in Sydney during the 40th Conference on Neural Information Processing Systems. The paper is \"Dynamic Evidential Routing: An Auditable Neurosymbolic Interface for Clinical Transformers Under Extreme Missingness.\" [OpenReview](https://openreview.net/forum?id=ONhXMZVkgE).",
    },
    {
      title: "NeSy 2026",
      dates: "1–4 September 2026",
      description:
        "**Accepted for a poster presentation.** [NeSy 2026](https://2026.nesyconf.org/), the 20th International Conference on Neurosymbolic Learning and Reasoning, in Lisbon. The paper is \"Dynamic Evidential Routing: A Neurosymbolic Transformer Interface for Calibrated Clinical Prediction Under Extreme Missingness.\" [OpenReview](https://openreview.net/forum?id=KE2aEix0TH).",
    },
    {
      title: "Mentorship: NeuroScope at INSEF-Plus",
      dates: "2026-27",
      description:
        "A project I mentored, [NeuroScope](https://github.com/vedikaguptain-glitch/Neuroscope), was **selected for the [INSEF-Plus Regional Fair (Online) 2026-27](https://sciencesociety.in/insef/INSEF_Plus_RegionalFair_2026_27.htm)** in Behavioural Science. It is student-led research by a two-student team, asking whether choices across different decision-making tasks can be studied as one continuous behavioural sequence.",
    },
    {
      title: "NSUCRYPTO 2026",
      dates: "2026",
      description:
        "Earned **international first place in Round 2** and **international second place in Round 1** in the school student category. Ranked **4th globally** and **1st in India** by score in both rounds, with both rankings tied in Round 1. [Official results](https://nsucrypto.nsu.ru/archive/2026/total_results/)",
    },
    {
      title: "International Radiochemistry Olympiad (IRChO)",
      dates: "November 2026",
      description:
        "Placed **second** representing India in the inaugural International Radiochemistry Olympiad final. [Diploma](/certificates/ircho-2026.png) · [Official results](https://ircho.org/results)",
    },
    {
      title: "Young Innovator Internship Challenge (YIIC)",
      dates: "2026",
      description:
        "Earned a [Certificate of Excellence](/certificates/yiic-2026.jpg) from Scaler School of Technology for my work during the five-week internship.",
    },
    {
      title: "AI Vulnerability Challenge - Xavier University",
      dates: "2026",
      description:
        "**First prize** at [Xavier University's AI Vulnerability Challenge](https://www.linkedin.com/feed/update/urn:li:activity:7510232515480145920/), with Saksham Yadav as Team Cipher Force. The competition drew 187 teams from 97 schools across 20 cities. Received an 11-inch iPad with the A16 chip and 128GB storage as the award.",
    },
    {
      title: "FXB Climate Advocates Program",
      dates: "Summer 2026",
      description: "Attended the Summer 2026 FXB Climate Advocates Program.",
    },
    {
      title: "IYNA Neuroscience 1 Capstone",
      dates: "2026",
      description:
        "Completed IYNA's 2026 Neuroscience I capstone track, including a research project and a written research review. These research requirements distinguish the capstone from the participant track.",
    },
    {
      title: "INSEF Regional Fair (Online)",
      dates: "2025",
      description:
        "Bronze prize for [MEN2 Predictor](https://insef.org/insef/INSEF_Regional_Fair_Online_2025_26_Results.htm), a medical ML research project on rare disease prediction.",
    },
    {
      title: "Runner H AI Agent Prompting Challenge",
      dates: "2025",
      description:
        "Won $500 in the [DEV.to Runner H AI Agent Prompting Challenge](https://dev.to/devteam/congrats-to-the-runner-h-ai-agent-prompting-challenge-winners-3aap) for innovative use of AI tools.",
    },
    {
      title: "Invisible Wars - Xavier University",
      dates: "2025",
      description:
        "Ranked Top 25 in [Invisible Wars: High School Cyber Defense Challenge](https://www.xavier.edu/invisible-wars/).",
    },
    {
      title: "HACKHAZARDS '25 Hackathon",
      dates: "2025",
      description:
        "Certified Top 100 at HACKHAZARDS '25 for [Nirvana AI](https://devfolio.co/projects/nirvanaai-4093) on Devfolio.",
    },
    {
      title: "Hit 35000+ followers on DEV.to",
      dates: "2025",
      description:
        "Built a following of 35000+ followers on [DEV.to](https://dev.to/arjuncodess) with 420,000+ views, sharing insights on coding, AI, and development.",
    },
    {
      title: "YC Startup School India",
      dates: "2026",
      description:
        "Selected for and attended YC Startup School India in Bangalore, with an 8% acceptance rate.",
    },
    {
      title: "Lodha Genius - Ashoka University Programme",
      dates: "2026",
      description:
        'Attended the Lodha Genius Programme at Ashoka University and wrote ["chain reaction."](https://arjunwritess.medium.com/list/chain-reaction-575bef231dc9), a series about the experience.',
    },
    {
      title: "CS50 Achievements",
      dates: "2023 - 2025",
      description:
        "Completed [CS50T](https://cs50.harvard.edu/certificates/ce13e906-e90f-4469-b1aa-ff24e88fa4be) and [CS50x](https://cs50.harvard.edu/certificates/0b5006d6-7765-4383-b72d-adc7067786c0) (Harvard's intro to technology and computer science). Gold certificates in [Puzzle Day 2024](https://cs50.harvard.edu/certificates/83f288c3-144d-45ae-9cfa-a20fadcaf82f) & [Puzzle Day 2025](https://cs50.harvard.edu/certificates/2f63e5e4-7c6d-48d5-9dbf-6af88fef95f6) (solved all problems). Completed [Ready Player 50](https://cs50.harvard.edu/certificates/784280e3-a410-4c61-af9a-20368a95e56f) (2023) - a prompt injection challenge.",
    },
  ],
  hobbiesInterests: [
    {
      title: "Competitive Programming",
      description:
        "Solved 400+ problems on [LeetCode](https://leetcode.com/u/arjuncodess/) (265k rank). Stepped away from daily problem-solving after a 600-day streak.",
    },
    {
      title: "Love Coding",
      description:
        "Building stuff out of code, turning ideas into functional applications. Shipped 20+ projects across web, AI, and ML.",
    },
    {
      title: "Technical Writing",
      description:
        "Writing educational content on web development, AI, and programming. 35000+ followers on [DEV.to](https://dev.to/arjuncodess) with 420K+ views.",
    },
    {
      title: "Writing & Personal Essays",
      description:
        'I write about life, feelings, and the questions I can\'t answer on my [Medium blog](https://medium.com/@arjunwritess). My series include ["chain reaction."](https://arjunwritess.medium.com/list/chain-reaction-575bef231dc9), about the Lodha Genius Programme, and ["to my love."](https://arjunwritess.medium.com/list/to-my-love-758949c73be0), a new series. Won 2nd place in a writing competition with an entry published in an anthology.',
    },
    {
      title: "Language Learning",
      description:
        "Stopped daily [Spanish practice](https://www.duolingo.com/profile/ArjunCodess) after a 600-day streak.",
    },
    {
      title: "Electronics & Arduino",
      description:
        "Exploring hardware projects with Arduino. Built multiple small projects over 10 days in September 2025.",
    },
  ],
  openSourceContributions: [
    {
      title: "Better Auth #12413",
      description: "Keep auth running without SCIM transactions (co-authored)",
      href: "https://github.com/better-auth/better-auth/pull/12413",
      type: "major",
      date: "Nov 2026",
    },
    {
      title: "Better Auth #11904",
      description: "Support OAuth on private HTTP networks (co-authored)",
      href: "https://github.com/better-auth/better-auth/pull/11904",
      type: "major",
      date: "Nov 2026",
    },
    {
      title: "Effect #8349",
      description: "Render domain errors in CLI output",
      href: "https://github.com/Effect-TS/effect/pull/8349",
      type: "major",
      date: "Oct 2026",
    },
    {
      title: "Effect #8351",
      description: "Resolve application directories across platforms",
      href: "https://github.com/Effect-TS/effect/pull/8351",
      type: "major",
      date: "Oct 2026",
    },
    {
      title: "Effect #8350",
      description: "Detect CLI terminal capabilities",
      href: "https://github.com/Effect-TS/effect/pull/8350",
      type: "major",
      date: "Oct 2026",
    },
    {
      title: "Storybook #36384",
      description: "Report story file parsing failures correctly",
      href: "https://github.com/storybookjs/storybook/pull/36384",
      type: "minor",
      date: "Sep 2026",
    },
    {
      title: "Grafana #133253",
      description: "Unload nested plugins safely",
      href: "https://github.com/grafana/grafana/pull/133253",
      type: "major",
      date: "Sep 2026",
    },
    {
      title: "Grafana #133074",
      description: "Keep equal-size chart points visible",
      href: "https://github.com/grafana/grafana/pull/133074",
      type: "minor",
      date: "Sep 2026",
    },
    {
      title: "Grafana #133075",
      description: "Remove unused getting-started SVG assets",
      href: "https://github.com/grafana/grafana/pull/133075",
      type: "minor",
      date: "Sep 2026",
    },
    {
      title: "fish-shell #13009",
      description: "Correct function query exit status",
      href: "https://github.com/fish-shell/fish-shell/pull/13009",
      type: "minor",
      date: "Sep 2026",
    },
    {
      title: "Tempo #7958",
      description: "Report module failures correctly",
      href: "https://github.com/grafana/tempo/pull/7958",
      type: "major",
      date: "Sep 2026",
    },
    {
      title: "Notesnook #8624",
      description: "Fix toolbar group indentation",
      href: "https://github.com/streetwriters/notesnook/pull/8624",
      type: "major",
      date: "Feb 2026",
      tech: ["TypeScript", "React", "Testing"],
      repoInfo: "13k+ stars",
    },
    {
      title: "next-cloudinary #601",
      description: "Fix fullscreen video sizing",
      href: "https://github.com/cloudinary-community/next-cloudinary/pull/601",
      type: "minor",
      date: "Oct 2025",
      tech: ["TypeScript", "Next.js", "Video"],
      repoInfo: "Cloudinary Official",
    },
    {
      title: "next-cloudinary #602",
      description: "Fix video player lifecycle on route changes",
      href: "https://github.com/cloudinary-community/next-cloudinary/pull/602",
      type: "major",
      date: "Oct 2025",
      tech: ["TypeScript", "Next.js", "React"],
      repoInfo: "Cloudinary Official",
    },
    {
      title: "Zero #2013",
      description: "Redesign mail header layout and controls",
      href: "https://github.com/Mail-0/Zero/pull/2013",
      type: "major",
      date: "Aug 2025",
      tech: ["TypeScript", "UI/UX", "React"],
      repoInfo: "10k+ stars",
    },
    {
      title: "Animata #379",
      description: "Add an interactive flower menu",
      href: "https://github.com/codse/animata/pull/379",
      type: "major",
      date: "Oct 2024",
    },
    {
      title: "Animata #368",
      description: "Add a team clock for multiple time zones",
      href: "https://github.com/codse/animata/pull/368",
      type: "major",
      date: "Oct 2024",
    },
  ],
} as const;
