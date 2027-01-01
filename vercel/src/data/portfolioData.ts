import {
  ProfileInfo,
  NavItem,
  AcademicItem,
  ExperienceItem,
  SkillItem,
  Project,
  LinkItem,
  LanguageItem,
  ToolItem,
  AchievementItem,
  GoalItem,
} from '../types';

export const NAV_ITEMS: NavItem[] = [
  {
    "id": "about",
    "label": "ABOUT",
    "shortDesc": "Profile & focus areas",
    "iconName": "User",
    "row": 1
  },
  {
    "id": "academic",
    "label": "ACADEMIC",
    "shortDesc": "B.Tech & Diploma",
    "iconName": "GraduationCap",
    "row": 1
  },
  {
    "id": "experience",
    "label": "EXPERIENCE",
    "shortDesc": "Internship & industry work",
    "iconName": "Briefcase",
    "row": 1
  },
  {
    "id": "skills",
    "label": "SKILLS",
    "shortDesc": "Technical focus areas",
    "iconName": "Cpu",
    "row": 1
  },
  {
    "id": "projects",
    "label": "PROJECTS",
    "shortDesc": "GitHub repositories",
    "iconName": "FolderGit2",
    "row": 1
  },
  {
    "id": "links",
    "label": "LINKS",
    "shortDesc": "Profiles & contact",
    "iconName": "ExternalLink",
    "row": 1
  },
  {
    "id": "languages",
    "label": "LANGUAGES",
    "shortDesc": "Code & spoken",
    "iconName": "Code2",
    "row": 2
  },
  {
    "id": "tools",
    "label": "TOOLS",
    "shortDesc": "Frameworks & tooling",
    "iconName": "Wrench",
    "row": 2
  },
  {
    "id": "achievements",
    "label": "ACHIEVEMENTS",
    "shortDesc": "Hackathons",
    "iconName": "Trophy",
    "row": 2
  },
  {
    "id": "lets-connect",
    "label": "LET'S CONNECT",
    "shortDesc": "Send a message",
    "iconName": "Mail",
    "row": 2
  },
  {
    "id": "goals",
    "label": "GOALS",
    "shortDesc": "What I am working on",
    "iconName": "Target",
    "row": 2
  }
];

export const PROFILE_DATA: ProfileInfo = {
  "name": "HRISHABH KUMAR",
  "title": "ECE (AI & ML) STUDENT | EMBEDDED & GPU DEVELOPER",
  "avatar": "/image.jpg",
  "status": "B.Tech ECE (AI & ML), AKTU, class of 2028",
  "phone": "+91 9117785976",
  "email": "krhrishabh14@gmail.com",
  "location": "Prayagraj, India",
  "timezone": "IST (UTC+5:30)",
  "bio": "B.Tech student in Electronics & Communication Engineering (AI & ML) at AKTU, building across embedded systems, low-level systems, GPU computing and applied AI.",
  "summary": "Diploma in Electronics Engineering from IERT Prayagraj, with work experience in semiconductor manufacturing and battery systems maintenance. Currently focused on C/C++, CUDA, embedded Linux, RISC-V RTL design and RAG / edge AI pipelines.",
  "metrics": [
    {
      "label": "B.Tech ECE",
      "value": "'28",
      "detail": "AI & ML, AKTU"
    },
    {
      "label": "Diploma",
      "value": "'25",
      "detail": "Electronics, IERT"
    },
    {
      "label": "GEMM Speedup",
      "value": "279x",
      "detail": "RTX 2050 vs OpenMP CPU"
    },
    {
      "label": "GFLOPS",
      "value": "852",
      "detail": "Tiled CUDA GEMM"
    }
  ],
  "socials": [
    {
      "platform": "GitHub",
      "url": "https://github.com/krhrishabh14",
      "username": "@krhrishabh14",
      "icon": "Github"
    },
    {
      "platform": "LinkedIn",
      "url": "https://www.linkedin.com/in/hrishabh-kumar-01b941282",
      "username": "in/hrishabh-kumar-01b941282",
      "icon": "Linkedin"
    },
    {
      "platform": "LeetCode",
      "url": "https://leetcode.com/u/hrishabh_ece/",
      "username": "hrishabh_ece",
      "icon": "Code2"
    }
  ]
};

export const ACADEMIC_DATA: AcademicItem[] = [
  {
    "id": "btech-ece-ai",
    "degree": "B.Tech in Electronics & Communication Engineering (AI & ML)",
    "institution": "Dr. A.P.J. Abdul Kalam Technical University",
    "period": "Class of 2028",
    "grade": "Pursuing",
    "location": "India",
    "description": "Undergraduate study in electronics and communication with an AI & ML specialisation.",
    "highlights": [],
    "keyCourses": []
  },
  {
    "id": "diploma-ece",
    "degree": "Diploma in Electronics Engineering",
    "institution": "IERT Prayagraj",
    "period": "Class of 2025",
    "grade": "Completed",
    "location": "Prayagraj, India",
    "description": "Diploma in electronics, completed before joining the B.Tech programme.",
    "highlights": [],
    "keyCourses": []
  }
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    "id": "exp-axlero",
    "role": "Data Analytics Intern",
    "company": "Axlero Solution",
    "companyType": "Internship",
    "period": "2026",
    "location": "Gurugram",
    "isCurrent": false,
    "summary": "Week 1 training-period projects in retail, banking and logistics analytics.",
    "achievements": [
      "Customer segmentation and churn prediction, including RFM features, clustering and classification models",
      "Credit risk scoring and loan default analysis, including handling class imbalance",
      "Delivery delay analysis and forecasting for supply chain data"
    ],
    "technologies": [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Statsmodels",
      "Matplotlib"
    ]
  },
  {
    "id": "exp-industry",
    "role": "Semiconductor Manufacturing & Battery Systems Maintenance",
    "company": "Industry experience",
    "companyType": "Electronics",
    "period": "Before B.Tech",
    "location": "India",
    "isCurrent": false,
    "summary": "Hands-on electronics work in semiconductor manufacturing operations and battery system maintenance.",
    "achievements": [
      "Semiconductor manufacturing operations",
      "Battery management system (BMS) maintenance and QA/QC"
    ],
    "technologies": [
      "BMS",
      "QA/QC"
    ]
  }
];

export const SKILLS_DATA: SkillItem[] = [
  {
    "name": "C / C++ and CUDA",
    "highlight": "GPU kernels for matrix multiplication, convolution and reduction",
    "category": "engineering"
  },
  {
    "name": "Embedded Linux & Device Drivers",
    "highlight": "Character device driver with a kernel buffer and safe user-space copies",
    "category": "engineering"
  },
  {
    "name": "RISC-V RTL Design",
    "highlight": "Verilog / SystemVerilog, custom vector processing unit",
    "category": "engineering"
  },
  {
    "name": "Edge AI",
    "highlight": "TensorRT, OpenCV and GStreamer on NVIDIA Jetson",
    "category": "ai-ml"
  },
  {
    "name": "RAG Pipelines",
    "highlight": "Hybrid graph and vector retrieval design",
    "category": "ai-ml"
  },
  {
    "name": "Data Analytics",
    "highlight": "EDA, clustering, classification and forecasting",
    "category": "ai-ml"
  },
  {
    "name": "Web APIs & Apps",
    "highlight": "FastAPI backends and React frontends",
    "category": "architecture"
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    "id": "cuda-lib",
    "title": "CUDA Matrix & Image Processing Library",
    "tagline": "GPU kernels benchmarked against OpenMP CPU baselines",
    "description": "C++17 / CUDA library for matrix multiplication, 5x5 image convolution and parallel reduction, with a benchmarking harness.",
    "fullOverview": "Optimised GPU kernels with numerical verification against CPU baselines, measured on an NVIDIA GeForce RTX 2050.",
    "architectureDetails": [
      "32x32 tiled GEMM with 2x2 register blocking",
      "Shared-memory 5x5 convolution with corner halo handling",
      "Parallel reduction over 16.7 million floats",
      "CMake build for CUDA 13.3+"
    ],
    "tags": [
      "C++17",
      "CUDA",
      "CMake",
      "OpenMP",
      "Nsight"
    ],
    "category": "GPU Computing",
    "githubUrl": "https://github.com/krhrishabh14/High-Performance-CUDA-Accelerated-Matrix-Image-Processing-Library",
    "featured": true,
    "status": "Open Source",
    "metrics": "852 GFLOPS / 279x GEMM speedup"
  },
  {
    "id": "ink-n-lens",
    "title": "Ink n Lens",
    "tagline": "Turns books and PDFs into stories, quizzes and narration",
    "description": "FastAPI + React app built for the Sarvam Year-End Hackathon 2026 using Sarvam Document AI, Sarvam 105B and Bulbul TTS.",
    "fullOverview": "Upload a document or paste text to get a reimagined narrative, an active-recall quiz and narrated audio in Indian languages.",
    "architectureDetails": [
      "Stories and quizzes in 23 Indian languages",
      "Narration in 11 languages with Bulbul voices",
      "FastAPI backend with a React + Vite frontend"
    ],
    "tags": [
      "FastAPI",
      "React",
      "Vite",
      "Sarvam AI"
    ],
    "category": "Applied AI",
    "githubUrl": "https://github.com/krhrishabh14/INK-N-LENS",
    "featured": true,
    "status": "Live Beta",
    "liveUrl": "https://ink-n-lens.vercel.app"
  },
  {
    "id": "pcie-driver",
    "title": "Linux Character Device Driver",
    "tagline": "Kernel module simulating GPU-host communication",
    "description": "Character device driver in C that reads and writes a 4 KB kernel buffer.",
    "fullOverview": "A Linux kernel module that creates a character device. PCIe support is planned.",
    "architectureDetails": [
      "Published: open, read, write and release file operations",
      "Published: safe copies between user and kernel space",
      "Planned: locking and ioctl control",
      "Planned: PCI driver tested with a QEMU virtual device"
    ],
    "tags": [
      "C",
      "Linux Kernel",
      "Kernel Module",
      "Character Device"
    ],
    "category": "Systems",
    "githubUrl": "https://github.com/krhrishabh14/Custom-Linux-Kernel-Module-PCIe-Char-Device-Driver",
    "featured": true,
    "status": "Open Source"
  },
  {
    "id": "riscv-vpu",
    "title": "RISC-V Core with Vector Unit",
    "tagline": "RTL design for matrix acceleration",
    "description": "Design for a 5-stage RV32I pipeline with a custom vector processing unit. The vector register file is published so far.",
    "fullOverview": "Work in progress: a SystemVerilog RISC-V core extended with vector instructions for multiply-accumulate workloads.",
    "architectureDetails": [
      "Published: 16 x 128-bit vector register file",
      "Planned: 5-stage RV32I pipeline",
      "Planned: 4x4 MAC array and custom vector instructions"
    ],
    "tags": [
      "SystemVerilog",
      "RISC-V",
      "RTL"
    ],
    "category": "Hardware Design",
    "githubUrl": "https://github.com/krhrishabh14/RISC-V-Microprocessor-with-Custom-Vector-Processing-Unit-VPU-",
    "featured": true,
    "status": "In Progress"
  },
  {
    "id": "jetson-vision",
    "title": "Edge Vision Pipeline on Jetson",
    "tagline": "C++ / TensorRT object detection pipeline",
    "description": "Pipeline design for real-time detection on Jetson Nano / Orin. The C++ skeleton is in place; inference is still to be implemented.",
    "fullOverview": "Work in progress: camera ingestion, TensorRT inference and tracking on NVIDIA Jetson.",
    "architectureDetails": [
      "Published: C++ pipeline skeleton",
      "Planned: GStreamer camera ingestion",
      "Planned: TensorRT inference and tracking"
    ],
    "tags": [
      "C++",
      "TensorRT",
      "GStreamer",
      "Jetson"
    ],
    "category": "Edge AI & CV",
    "githubUrl": "https://github.com/krhrishabh14/Low-Latency-Edge-Vision-Pipeline-on-Jetson-Nano-Orin",
    "featured": true,
    "status": "In Progress"
  },
  {
    "id": "hybrid-rag",
    "title": "Hybrid Graph-Vector RAG Engine",
    "tagline": "Retrieval combining vector search and a knowledge graph",
    "description": "Design for a FastAPI RAG backend with automated evaluation. The project structure is set up; implementation is pending.",
    "fullOverview": "Work in progress: hybrid retrieval for grounded LLM answers.",
    "architectureDetails": [
      "Planned: document parsing and chunking",
      "Planned: vector and graph indexing",
      "Planned: automated evaluation"
    ],
    "tags": [
      "Python",
      "FastAPI",
      "RAG"
    ],
    "category": "Applied AI",
    "githubUrl": "https://github.com/krhrishabh14/Hybrid-Graph-Vector-RAG-Engine-with-Automated-Evaluation-LLM-Backend",
    "featured": true,
    "status": "In Progress"
  }
];

export const LINKS_DATA: LinkItem[] = [
  {
    "id": "link-github",
    "title": "GitHub",
    "category": "Source Code",
    "url": "https://github.com/krhrishabh14",
    "description": "Repositories for CUDA, Linux drivers, RISC-V and applied AI.",
    "icon": "Github"
  },
  {
    "id": "link-linkedin",
    "title": "LinkedIn",
    "category": "Network & Career",
    "url": "https://www.linkedin.com/in/hrishabh-kumar-01b941282",
    "description": "Professional profile.",
    "icon": "Linkedin"
  },
  {
    "id": "link-leetcode",
    "title": "LeetCode",
    "category": "Problem Solving",
    "url": "https://leetcode.com/u/hrishabh_ece/",
    "description": "Coding practice profile.",
    "icon": "Code2"
  },
  {
    "id": "link-email",
    "title": "Email",
    "category": "Contact",
    "url": "mailto:krhrishabh14@gmail.com",
    "description": "Write to me directly.",
    "icon": "Mail"
  }
];

export const LANGUAGES_DATA: LanguageItem[] = [
  {
    "name": "C / C++",
    "type": "programming",
    "proficiency": "Current focus",
    "context": "GPU computing, drivers and embedded work.",
    "favoriteFrameworks": [
      "CUDA",
      "CMake",
      "OpenMP"
    ]
  },
  {
    "name": "Python",
    "type": "programming",
    "proficiency": "Applied AI & data",
    "context": "Analytics projects and FastAPI backends.",
    "favoriteFrameworks": [
      "FastAPI",
      "PyTorch",
      "Pandas",
      "Scikit-learn"
    ]
  },
  {
    "name": "Verilog / SystemVerilog",
    "type": "programming",
    "proficiency": "Hardware design",
    "context": "RISC-V and vector unit RTL.",
    "favoriteFrameworks": [
      "RISC-V"
    ]
  },
  {
    "name": "JavaScript / TypeScript",
    "type": "programming",
    "proficiency": "Web",
    "context": "React frontends.",
    "favoriteFrameworks": [
      "React",
      "Vite"
    ]
  },
  {
    "name": "English",
    "type": "spoken",
    "proficiency": "Professional",
    "context": "Technical writing and documentation."
  },
  {
    "name": "Hindi",
    "type": "spoken",
    "proficiency": "Native",
    "context": "Everyday and professional conversation."
  }
];

export const TOOLS_DATA: ToolItem[] = [
  {
    "name": "CUDA & Nsight",
    "category": "Edge & Embedded",
    "useCase": "GPU kernels and profiling",
    "icon": "Cpu"
  },
  {
    "name": "TensorRT",
    "category": "AI & ML Frameworks",
    "useCase": "Model inference on NVIDIA hardware",
    "icon": "Zap"
  },
  {
    "name": "PyTorch",
    "category": "AI & ML Frameworks",
    "useCase": "Model development",
    "icon": "Flame"
  },
  {
    "name": "OpenCV",
    "category": "AI & ML Frameworks",
    "useCase": "Computer vision",
    "icon": "Video"
  },
  {
    "name": "FastAPI",
    "category": "Cloud & Distributed",
    "useCase": "Python APIs",
    "icon": "Send"
  },
  {
    "name": "React",
    "category": "Development & DevSecOps",
    "useCase": "Web interfaces",
    "icon": "Code"
  },
  {
    "name": "Linux",
    "category": "Development & DevSecOps",
    "useCase": "Kernel modules and development",
    "icon": "Terminal"
  },
  {
    "name": "Git & GitHub",
    "category": "Development & DevSecOps",
    "useCase": "Version control",
    "icon": "GitBranch"
  },
  {
    "name": "CMake",
    "category": "Development & DevSecOps",
    "useCase": "C / C++ builds",
    "icon": "Boxes"
  },
  {
    "name": "NVIDIA Jetson",
    "category": "Edge & Embedded",
    "useCase": "Edge AI target platform",
    "icon": "Microchip"
  }
];

export const ACHIEVEMENTS_DATA: AchievementItem[] = [
  {
    "id": "ach-sarvam",
    "title": "Sarvam Year-End Hackathon 2026",
    "organization": "Sarvam AI",
    "date": "2026",
    "category": "Hackathon",
    "description": "Built Ink n Lens for the \"Read More Books\" track.",
    "badge": "Participant"
  }
];

export const GOALS_DATA: GoalItem[] = [
  {
    "id": "goal-1",
    "period": "Now",
    "title": "Deepen GPU and low-level systems work",
    "category": "AI Tech",
    "description": "C/C++, CUDA and embedded Linux.",
    "status": "In Progress"
  },
  {
    "id": "goal-2",
    "period": "Now",
    "title": "Build out the RISC-V vector core",
    "category": "AI Tech",
    "description": "Extend the published register file into the full pipeline and vector unit.",
    "status": "In Progress"
  },
  {
    "id": "goal-3",
    "period": "Now",
    "title": "Implement RAG and edge AI pipelines",
    "category": "Open Source",
    "description": "Turn the Hybrid RAG and Jetson vision designs into working code, including automated evaluation.",
    "status": "Planned"
  },
  {
    "id": "goal-4",
    "period": "Now",
    "title": "Complete B.Tech in ECE (AI & ML)",
    "category": "Personal",
    "description": "Expected 2028.",
    "status": "In Progress"
  }
];
