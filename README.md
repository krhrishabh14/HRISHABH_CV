# Hrishabh Kumar — Personal Portfolio

A unified monorepo containing the source code for my personal developer portfolio websites — showcasing my academic background, work experience, and engineering projects across **RTL/VLSI**, **Embedded Systems**, **AI/ML**, and **Full-Stack Development**.

**Live Site:** [hrishabhfoliovercel.vercel.app](https://hrishabhfoliovercel.vercel.app)

---

## Repository Structure

This repository consolidates both portfolio variants while preserving their full Git commit histories:

```text
hrishabhfolio.vercel/
├── vercel/     # Latest portfolio build (deployed on Vercel)
├── online/     # Academic portfolio build (formerly hrishabhfolio.online)
└── README.md

```

| Directory | Stack | Origin | Description |
| --- | --- | --- | --- |
| **`vercel/`** | TypeScript, CSS, HTML | `hrishabhfolio.vercel` | Primary portfolio with academic, work experience, and project data |
| **`online/`** | TypeScript, CSS, HTML | `hrishabhfolio.online` | Earlier academic portfolio version |

---

## Highlights & Content

* **Education** — B.Tech in Electronics & Communication Engineering (AI & ML specialization), AKTU; Diploma in Electronics Engineering, IERT Prayagraj.
* **Experience** — Semiconductor manufacturing operations, battery management systems (BMS) maintenance & QA/QC, and AI/ML engineering.
* **Featured Projects** — RISC-V CPU & Vector Processing cores, FPGA Matrix Multiplication Accelerators, CUDA-accelerated libraries, Linux kernel drivers, and AI/web applications.

---

## Deployment Note

Since this is a monorepo, set the **Root Directory** to `vercel/` in your Vercel (or Netlify) project settings so automatic production deployments build the latest portfolio cleanly.

## Running Locally

```bash
git clone [https://github.com/krhrishabh14/hrishabhfolio.vercel.git](https://github.com/krhrishabh14/hrishabhfolio.vercel.git)
cd hrishabhfolio.vercel/vercel
npm install
npm run dev

```

---

## Connect with Me

* **Portfolio:** [hrishabhfoliovercel.vercel.app](https://hrishabhfoliovercel.vercel.app)
* **GitHub:** [@krhrishabh14](https://github.com/krhrishabh14)
* **LinkedIn:** linkedin.com/in/hrishabh-kumar-01b941282

## License

This project is open-source and licensed under the MIT License.

