<div align="center">

# Hrishabh Kumar

### Personal Portfolio · Embedded Systems · GPU Computing · Applied AI

[![Live Site](https://img.shields.io/badge/Live_Site-Visit-C5A059?style=for-the-badge&logo=vercel&logoColor=white)](https://www.hrishabhfolio.online)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0A66C2?style=for-the-badge)](https://www.linkedin.com/in/hrishabh-kumar-01b941282)
[![LeetCode](https://img.shields.io/badge/LeetCode-Profile-FFA116?style=for-the-badge&logo=leetcode&logoColor=white)](https://leetcode.com/u/hrishabh_ece/)
[![Email](https://img.shields.io/badge/Email-Write-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:krhrishabh14@gmail.com)

![React](https://img.shields.io/badge/React_19-20232A?style=flat-square&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-DD2C00?style=flat-square&logo=firebase&logoColor=white)

<a href="https://www.hrishabhfolio.online"><img src="docs/preview.png" alt="Portfolio preview" width="90%"></a>

</div>

---

## 👋 About

I'm a B.Tech student in **Electronics & Communication Engineering (AI & ML)** at AKTU (class of 2028), with a Diploma in Electronics Engineering from IERT Prayagraj. I work on C/C++, CUDA, embedded Linux, and full-stack apps, and I am learning RISC-V RTL design and edge AI.

## ✨ Site features

- 🌗 Light and dark themes with zero flash on load
- ⌘ Quick-jump command palette (`Ctrl+K` / `⌘K`) for sections, projects, theme & contact actions
- 🔎 Searchable & filterable projects with architecture inspector modal and copy-repo action
- 🗂️ Single-page layout with hash & pathname deep links (e.g. `/projects`, `#experience`)
- 📄 Print-isolated CV view (A4 PDF export)
- 📇 Downloadable contact card (`.vcf`)
- 📬 Validated contact form and live guestbook backed by Firestore

## 🚀 Featured projects

| Project | What it is | Status |
| --- | --- | --- |
| [CUDA Matrix & Image Processing](https://github.com/krhrishabh14/High-Performance-CUDA-Accelerated-Matrix-Image-Processing-Library) | GPU kernels for GEMM, convolution and reduction | Available |
| [Ink n Lens](https://github.com/krhrishabh14/INK-N-LENS) | Books and PDFs turned into stories, quizzes and narration | [Live](https://ink-n-lens.vercel.app) |
| [Linux Character Driver](https://github.com/krhrishabh14/Custom-Linux-Kernel-Module-PCIe-Char-Device-Driver) | Kernel module with a buffer-backed character device | Basic version |
| [RISC-V with Vector Unit](https://github.com/krhrishabh14/RISC-V-Microprocessor-with-Custom-Vector-Processing-Unit-VPU-) | SystemVerilog core for matrix acceleration | In progress |
| [Jetson Edge Vision](https://github.com/krhrishabh14/Low-Latency-Edge-Vision-Pipeline-on-Jetson-Nano-Orin) | C++ / TensorRT detection pipeline | In progress |
| [Hybrid Graph-Vector RAG](https://github.com/krhrishabh14/Hybrid-Graph-Vector-RAG-Engine-with-Automated-Evaluation-LLM-Backend) | Retrieval over vectors and a knowledge graph | In progress |

## 🛠️ Run locally

```bash
git clone https://github.com/krhrishabh14/HRISHABH_CV.git
cd HRISHABH_CV/vercel
npm install
npm run dev
```

The site runs at `http://localhost:3000`.

## ✏️ Edit the content

| To change | Edit |
| --- | --- |
| Profile, education, experience, projects, skills | `vercel/src/data/portfolioData.ts` |
| Photo | `vercel/public/image.jpg` |
| About page cards | `vercel/src/components/divisions/AboutDivision.tsx` |
| Sidebar social links | `vercel/src/components/Sidebar.tsx` |

## ☁️ Deploy

- **Vercel:** set the **Root Directory** to `vercel/`. Pushes to `main` deploy automatically.
- **Firestore rules:** publish `vercel/firestore.rules` from the Firebase console. Vercel does not deploy them.

## 📁 Structure

```text
HRISHABH_CV/
├── vercel/   # Current site
├── docs/     # README images
└── README.md
```

## 📜 License

This project is open-source and licensed under the MIT License.
