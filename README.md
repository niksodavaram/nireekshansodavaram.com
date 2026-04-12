<div align="center">

<img src="https://horizons-cdn.hostinger.com/d30fad63-7fdc-4312-9101-ce02b3aaea0a/whatsapp-image-2026-01-25-at-13.21.42-kWOTX.jpeg" alt="Dr. Nireekshan Sodavaram" width="160" style="border-radius:50%;" />

# 🚀 Dr. Nireekshan Sodavaram — Portfolio

### *Principal Systems Architect · Silicon-to-Cloud Infrastructure Lead · Mission-Critical SRE*

[![Live Site](https://img.shields.io/badge/🌐_Live_Site-Visit_Portfolio-0ea5e9?style=for-the-badge)](https://niksodavaram.com)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Connect-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/niksodavaram)
[![GitHub](https://img.shields.io/badge/GitHub-niksodavaram-181717?style=for-the-badge&logo=github&logoColor=white)](https://github.com/niksodavaram)

---

> *"I architect the entire data journey — from silicon to sovereign cloud. Delivering 99.9%+ reliability for Defence, Banking, and regulated industries."*

</div>

---

## ✨ What This Portfolio Showcases

This is not a template. This is a **living, production-grade portfolio platform** built by a Principal Architect with 15+ years of hands-on experience across edge computing, Kubernetes, cloud infrastructure, and mission-critical systems.

Every section is dynamically managed, SEO-optimised, and backed by a real-time Supabase backend — because even a portfolio should be engineered to enterprise standards.

---

## 🏛️ Architecture Overview

```
┌─────────────────────────────────────────────────────────────┐
│                    nireekshan-portfolio                      │
│                                                             │
│  ┌─────────────────┐        ┌──────────────────────────┐   │
│  │   React 18 SPA  │◄──────►│   Supabase Backend       │   │
│  │  (Vite + JSX)   │        │  • Auth (Admin Panel)    │   │
│  └────────┬────────┘        │  • Storage (CV / Certs)  │   │
│           │                 │  • Realtime DB           │   │
│  ┌────────▼────────┐        └──────────────────────────┘   │
│  │  Tailwind CSS   │                                        │
│  │  + Radix UI     │        ┌──────────────────────────┐   │
│  │  + Framer Motion│        │   Build Pipeline         │   │
│  └────────┬────────┘        │  • Vite 4 (Terser)       │   │
│           │                 │  • LLMs.txt Generator    │   │
│  ┌────────▼────────┐        │  • ESLint + PostCSS      │   │
│  │  React Router 6 │        └──────────────────────────┘   │
│  │  (SPA Routing)  │                                        │
│  └─────────────────┘                                        │
└─────────────────────────────────────────────────────────────┘
```

---

## 🛠️ Tech Stack

<div align="center">

### Frontend

![React](https://img.shields.io/badge/React_18-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Vite](https://img.shields.io/badge/Vite_4-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![TailwindCSS](https://img.shields.io/badge/Tailwind_CSS_3-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

### UI & Animation

![Framer Motion](https://img.shields.io/badge/Framer_Motion-black?style=for-the-badge&logo=framer&logoColor=white)
![Radix UI](https://img.shields.io/badge/Radix_UI-161618?style=for-the-badge&logo=radix-ui&logoColor=white)
![Lucide](https://img.shields.io/badge/Lucide_React-F56040?style=for-the-badge&logo=lucide&logoColor=white)

### Backend & Data

![Supabase](https://img.shields.io/badge/Supabase-3ECF8E?style=for-the-badge&logo=supabase&logoColor=white)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)

### Tooling & Quality

![ESLint](https://img.shields.io/badge/ESLint-4B3263?style=for-the-badge&logo=eslint&logoColor=white)
![PostCSS](https://img.shields.io/badge/PostCSS-DD3A0A?style=for-the-badge&logo=postcss&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Yarn](https://img.shields.io/badge/Yarn-2C8EBB?style=for-the-badge&logo=yarn&logoColor=white)

</div>

---

## 📁 Project Structure

```
nireekshan-portfolio/
├── 📄 index.html               # Root HTML entry point
├── ⚙️  vite.config.js           # Vite build config + custom plugins
├── 🎨 tailwind.config.js       # Tailwind design tokens
├── 🔍 eslint.config.mjs        # Linting rules
├── 🔧 tools/
│   └── generate-llms.js        # LLMs.txt generator (AI-discovery ready)
├── 🔌 plugins/                 # Custom Vite plugins
├── 🌐 public/                  # Static assets
└── 📦 src/
    ├── main.jsx                # React entry point
    ├── App.jsx                 # Root router + layout
    ├── index.css               # Global styles
    ├── context/                # React Context (auth, theme)
    ├── lib/                    # Utility functions
    ├── pages/                  # Route-level pages
    └── components/
        ├── 🦸 Hero.jsx                         # Animated hero with video bg
        ├── 👤 About.jsx                        # Professional bio
        ├── 🧠 TechnicalSkills.jsx              # Skills showcase
        ├── 🗂️  Projects.jsx                    # Project highlights
        ├── 📂 Portfolio.jsx                    # Portfolio gallery
        ├── 🔬 CaseStudies.jsx                  # In-depth case studies
        ├── 📖 ResearchPublications.jsx         # Academic publications
        ├── 📝 Blog.jsx / Article.jsx           # Technical articles
        ├── ✍️  ArticleDevSecOpsHighSecurity.jsx # DevSecOps article
        ├── ✍️  ArticleSecureDataPlatforms.jsx   # Secure data article
        ├── 🏆 LicensesCertifications.jsx       # Certs & credentials
        ├── 📬 Contact.jsx                      # Contact form
        ├── 🔐 AdminAuth.jsx                    # Admin login
        ├── 🖥️  AdminDashboard.jsx              # Admin control panel
        ├── 📄 AdminCVManager.jsx               # CV upload management
        ├── 🏅 AdminCertificateManager.jsx      # Certificate CRUD
        ├── 📚 AdminPublicationManager.jsx      # Publications CRUD
        └── 🛡️  ProtectedAdminRoute.jsx         # Route guard
```

---

## 🌟 Key Features

| Feature | Description |
|---|---|
| 🎬 **Animated Hero** | Full-screen video background with role-cycling title animation via Framer Motion |
| 🔐 **Admin CMS** | Protected admin panel for managing CV, certificates, and publications via Supabase |
| 📱 **Fully Responsive** | Mobile-first design with Tailwind CSS breakpoints |
| ♿ **Accessible** | Radix UI primitives ensure WCAG-compliant UI components |
| 🔍 **SEO Optimised** | `react-helmet` meta management + `SEO.jsx` component per route |
| 🤖 **AI-Discovery Ready** | Custom `tools/generate-llms.js` generates `llms.txt` for LLM indexing |
| ⚡ **Blazing Fast** | Vite + Terser production builds with code splitting |
| 🔒 **NV1 Cleared Author** | Content reflects work in Defence, Banking, and regulated industries |

---

## 🚀 Getting Started

### Prerequisites

- Node.js `>=20` (see `.nvmrc`)
- Yarn or npm
- A [Supabase](https://supabase.com) project (for admin features)

### Installation

```bash
# Clone the repository
git clone https://github.com/niksodavaram/nireekshan-portfolio.git
cd nireekshan-portfolio

# Use correct Node version
nvm use

# Install dependencies
yarn install
```

### Environment Variables

Create a `.env` file in the project root:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Development

```bash
yarn dev
# App runs at http://localhost:3000
```

### Production Build

```bash
yarn build
# Generates optimised dist/ with LLMs.txt
```

### Preview Build

```bash
yarn preview
# Preview at http://localhost:3000
```

### Lint

```bash
yarn lint         # Errors only
yarn lint:warn    # Errors + warnings
```

---

## 🗺️ Site Sections

```
/ ──────────────────────────── Home (Hero + Welcome)
├── /about ─────────────────── About Me
├── /skills ────────────────── Technical Skills
├── /projects ──────────────── Projects & Portfolio
├── /case-studies ──────────── Case Studies
├── /publications ──────────── Research Publications
├── /blog ──────────────────── Technical Blog
│   ├── /blog/devsecops ────── DevSecOps in High-Security Environments
│   └── /blog/secure-data ──── Secure Data Platforms
├── /certifications ────────── Licences & Certifications
├── /contact ───────────────── Contact
└── /admin ─────────────────── 🔐 Protected Admin Panel
    ├── /admin/cv ──────────── CV Manager
    ├── /admin/certificates ─── Certificate Manager
    └── /admin/publications ─── Publication Manager
```

---

## 👨‍💻 About the Author

<div align="center">

<img src="https://horizons-cdn.hostinger.com/d30fad63-7fdc-4312-9101-ce02b3aaea0a/whatsapp-image-2026-01-25-at-13.21.42-kWOTX.jpeg" alt="Dr. Nireekshan Sodavaram" width="120" style="border-radius:50%;" />

**Dr. Nireekshan Sodavaram**
*PhD Computer Science · NV1 Security Clearance · 15+ Years Enterprise Infrastructure*

</div>

Dr. Nireekshan Sodavaram is a **Principal Systems Architect** and founder of **NovaStack**, specialising in Silicon-to-Cloud infrastructure for Defence, Banking, and regulated industries. With experience spanning Kubernetes at scale (3,000+ edge nodes), OpenShift, AWS/Azure, zero-touch provisioning, and real-time distributed systems, he architects infrastructure that never fails when it matters most.

**Key engagements include:**
- 🏦 **NAB** — Microservices & edge infrastructure for 600+ bank branches
- ⚡ **Energy Australia** — ACCC/CDR compliant cloud platforms
- 🛡️ **Saab** — RTI DDS real-time systems, RHEL, monitoring (NV1 cleared work)
- 🏗️ **NEXTDC** — Private cloud, OpenStack infrastructure
- 🎓 **Otago University** — PhD research in distributed systems

---

## 📜 Licence

This project is **private and proprietary**. All content, code, and design are copyright © Dr. Nireekshan Sodavaram. Not licensed for reuse or redistribution.

---

<div align="center">

**Built with ❤️ in Sydney, NSW, Australia**

[![React](https://img.shields.io/badge/React-18-61DAFB?logo=react)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-4-646CFF?logo=vite)](https://vitejs.dev)
[![Tailwind](https://img.shields.io/badge/Tailwind-3-38B2AC?logo=tailwind-css)](https://tailwindcss.com)
[![Supabase](https://img.shields.io/badge/Supabase-Backend-3ECF8E?logo=supabase)](https://supabase.com)

</div>
