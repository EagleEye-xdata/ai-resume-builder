<div align="center">

<img src="https://img.shields.io/badge/Next.js-15-black?style=for-the-badge&logo=next.js&logoColor=white" />
<img src="https://img.shields.io/badge/TypeScript-5.7-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />
<img src="https://img.shields.io/badge/TailwindCSS-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" />
<img src="https://img.shields.io/badge/MongoDB-8.8-47A248?style=for-the-badge&logo=mongodb&logoColor=white" />
<img src="https://img.shields.io/badge/License-MIT-violet?style=for-the-badge" />

# 🚀 ResumeAI — AI-Powered Resume Builder

**Build ATS-optimized, recruiter-approved resumes in minutes — featuring real-time AI writing assistance, a live A4 editor, and an ATS score dial.**

[![Watch the Loom Demo](https://img.shields.io/badge/Loom_Video-Watch_Demo_🎥-E25C22?style=for-the-badge&logo=loom&logoColor=white)](YOUR_LOOM_VIDEO_LINK_HERE)

[Live Demo](http://localhost:3001) · [Report Bug](https://github.com/yourusername/ai-resume-builder/issues) · [Request Feature](https://github.com/yourusername/ai-resume-builder/issues)

</div>

---

## 📌 Objective

ResumeAI solves one of the most frustrating job-search challenges: **building a polished, ATS-optimized resume fast**.

Most applicants lose opportunities not because of lack of skills, but because their resume fails Applicant Tracking System (ATS) scans before a human ever reads it. ResumeAI combines AI writing assistance, real-time keyword analysis, and recruiter-approved templates into a single premium web workspace — helping job seekers land more interviews with less effort.

> Built as a fully functional SaaS product with JWT authentication, MongoDB persistence, AI text generation, ATS scoring, PDF/DOCX export, and a premium 3-column IDE-style resume editor.

---

## ✨ Features

### 🤖 AI Writing Assistant
- **AI Summary Generator** — auto-writes a professional 3-4 line summary based on your role and skills
- **Career Objective Builder** — generates goal-oriented career statements tuned to your target job
- **Bullet Point Optimizer** — rewrites experience bullets with action verbs and measurable impact metrics
- **Smart Skill Suggestions** — detects missing keywords from your target role and suggests them instantly

### 📊 Real-Time ATS Scoring Engine
- Calculates an **ATS score (0–100)** based on keyword density and completeness
- Visual circular progress ring showing match percentage
- Shows **matched vs. missing keywords** as clickable tag clouds
- Generates prioritized recruiter checklists with specific fix suggestions
- Tracks **Completeness Score** and **Keyword Density Score** separately

### 🎨 5 Premium Resume Templates
| Template | Best For |
|---|---|
| **Modern Tech** | Engineers, Developers, Data roles |
| **Minimal Professional** | Consulting, Operations, Business |
| **Corporate** | Management, Finance, Leadership |
| **Startup Style** | Founders, Generalists, Growth roles |
| **Student / Fresher** | Internships, Entry-level, Recent grads |

### 🖊️ 3-Column IDE Resume Workspace
- **Left Dock** — Icon navigation between Editor, Templates, ATS, and Export panels
- **Center Editor** — Multi-step tabbed forms (Profile → Summary → Experience → Projects → Education → Skills → Layout)
- **Right Canvas** — Live A4 paper preview with zoom controls (50%–150%) and margin presets (Tight / Normal / Wide)
- Drag-and-drop section reordering with Up/Down controls

### 📤 Export & Share
- **PDF Export** — Print-ready, perfectly typeset PDF output
- **Word (DOCX) Export** — Fully editable `.doc` format for recruiters
- **Shareable Links** — Generate unique read-only resume URLs for recruiters
- Auto-copies link to clipboard

### 🔐 Authentication & Persistence
- JWT-based auth with **access tokens (20 min)** + **refresh tokens (30 days)**
- Secure HTTP-only cookie sessions
- Auto-save with debounced cloud sync every 800ms
- Duplicate, edit, and delete resumes from the dashboard

### 🎨 Premium UI/UX
- **Dark & Light mode** with smooth system-aware transitions
- Glassmorphic headers and cards with `backdrop-blur`
- `Outfit` + `Plus Jakarta Sans` premium Google Fonts
- Shimmering skeleton loaders and empty states
- Animated hover effects and microinteractions throughout
- Fully **mobile responsive** layout

---

## 🛠️ Tech Stack

### Frontend
| Technology | Version | Purpose |
|---|---|---|
| [Next.js](https://nextjs.org/) | 15.0 | React framework with App Router |
| [React](https://react.dev/) | 19.0 | UI library |
| [TypeScript](https://www.typescriptlang.org/) | 5.7 | Type-safe development |
| [Tailwind CSS](https://tailwindcss.com/) | 3.4 | Utility-first styling |
| [Lucide React](https://lucide.dev/) | 0.468 | Icon system |
| [next-themes](https://github.com/pacocoursey/next-themes) | 0.4 | Dark/light mode |

### Backend & Database
| Technology | Version | Purpose |
|---|---|---|
| [MongoDB](https://www.mongodb.com/) | via Mongoose 8.8 | NoSQL database |
| [MongoDB Memory Server](https://github.com/typegoose/mongodb-memory-server) | 11.2 | Zero-config embedded DB for dev |
| [Mongoose](https://mongoosejs.com/) | 8.8 | ODM for MongoDB |
| [jsonwebtoken](https://github.com/auth0/node-jsonwebtoken) | 9.0 | JWT auth tokens |
| [bcryptjs](https://github.com/dcodeIO/bcrypt.js) | 2.4 | Password hashing |

### Forms & Validation
| Technology | Purpose |
|---|---|
| [Zod](https://zod.dev/) | Schema validation for all API inputs |
| [React Hook Form](https://react-hook-form.com/) | Form state management |
| [@hookform/resolvers](https://github.com/react-hook-form/resolvers) | Zod integration |

### Dev Tools
| Technology | Purpose |
|---|---|
| [ESLint](https://eslint.org/) | Linting |
| [Prettier](https://prettier.io/) | Code formatting |
| [Zustand](https://zustand-demo.pmnd.rs/) | Lightweight state management |

---

## 🗂️ Project Structure

```
ai-resume-builder/
├── src/
│   ├── app/                          # Next.js App Router
│   │   ├── (auth)/                   # Auth route group
│   │   │   ├── login/page.tsx
│   │   │   ├── signup/page.tsx
│   │   │   └── forgot-password/page.tsx
│   │   ├── api/                      # REST API routes
│   │   │   ├── auth/                 # login, signup, logout, me, forgot-password
│   │   │   ├── resumes/              # CRUD + versioning
│   │   │   ├── ai/                   # AI writing assistant
│   │   │   ├── ats/                  # ATS analysis
│   │   │   ├── export/[format]/      # PDF / DOC export
│   │   │   ├── dashboard/            # Stats API
│   │   │   └── drafts/               # Draft persistence
│   │   ├── builder/page.tsx          # Resume IDE workspace
│   │   ├── dashboard/page.tsx        # User dashboard
│   │   ├── layout.tsx                # Root layout with ThemeProvider
│   │   ├── page.tsx                  # Landing page
│   │   └── globals.css               # Design system + tokens
│   │
│   ├── components/                   # Shared UI components
│   │   ├── layout/app-shell.tsx      # Glassmorphic navbar + session
│   │   ├── providers/theme-provider.tsx
│   │   └── ui/                       # Base component library
│   │       ├── button.tsx
│   │       ├── card.tsx              # Card + CardHeader + CardContent + CardDescription
│   │       ├── input.tsx
│   │       └── textarea.tsx
│   │
│   ├── features/                     # Feature-based domain modules
│   │   ├── ai/services/              # AI text generation logic
│   │   ├── ats/services/             # ATS keyword scoring engine
│   │   ├── auth/                     # Auth form + validators
│   │   ├── dashboard/                # Dashboard client + stats
│   │   ├── export/services/          # PDF + DOCX rendering
│   │   ├── resumes/                  # Builder, preview, types, validators
│   │   └── templates/                # Template catalog + types
│   │
│   ├── server/                       # Server-only code
│   │   ├── db/mongoose.ts            # DB connection (real or in-memory)
│   │   ├── models/                   # Mongoose schemas
│   │   └── services/                 # auth, resume, analytics services
│   │
│   ├── hooks/                        # Custom React hooks
│   ├── lib/                          # Utilities (cn, API client, server response)
│   └── types/                        # Shared TypeScript types
│
├── .env.example                      # Environment variable template
├── tailwind.config.ts                # Extended design system
├── next.config.ts
├── tsconfig.json
└── package.json
```

---

## ⚙️ Setup & Installation

### Prerequisites
- **Node.js** v18.17+ ([Download](https://nodejs.org/))
- **npm** v9+ (comes with Node.js)
- **Git** ([Download](https://git-scm.com/))

### 1. Clone the Repository

```bash
git clone https://github.com/yourusername/ai-resume-builder.git
cd ai-resume-builder
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

```bash
cp .env.example .env
```

Then edit `.env` with your values:

```env
# ─── Database ────────────────────────────────────────────────────────────────
# Optional: Leave blank to use the built-in zero-config embedded MongoDB
MONGODB_URI=mongodb://127.0.0.1:27017/ai-resume-builder

# ─── JWT Secrets (Required) ──────────────────────────────────────────────────
# Generate with: node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
JWT_ACCESS_SECRET=your-long-random-access-secret-here
JWT_REFRESH_SECRET=your-different-long-random-refresh-secret-here

# ─── App URL ─────────────────────────────────────────────────────────────────
NEXT_PUBLIC_APP_URL=http://localhost:3000

# ─── MongoDB Memory Server Cache ─────────────────────────────────────────────
MONGOMS_DOWNLOAD_DIR=.cache/mongodb-binaries
MONGOMS_PREFER_GLOBAL_PATH=false

# ─── Optional AI / OAuth ─────────────────────────────────────────────────────
OPENAI_API_KEY=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
```

> **Note:** If `MONGODB_URI` is not set, the app automatically starts an embedded MongoDB instance stored under `.data/mongodb/`. No separate database installation required for development!

### 4. Run the Development Server

```bash
npm run dev
```

Open **[http://localhost:3000](http://localhost:3000)** in your browser.

### 5. (Optional) Generate Strong JWT Secrets

```bash
node -e "console.log('ACCESS:', require('crypto').randomBytes(64).toString('hex'))"
node -e "console.log('REFRESH:', require('crypto').randomBytes(64).toString('hex'))"
```

---

## 🧪 Available Scripts

```bash
npm run dev          # Start development server with hot reload
npm run build        # Build production bundle
npm run start        # Start production server
npm run lint         # Run ESLint checks
npm run typecheck    # Run TypeScript type checking (no emit)
```

---

## 📸 Screens Overview

| Screen | Description |
|---|---|
| **Landing Page** | Hero section, features grid, testimonials, interactive pricing toggle, CTA |
| **Sign Up / Login** | Glassmorphic auth forms with inline icon inputs, error states, loading spinners |
| **Forgot Password** | Email reset flow with success confirmation state |
| **Dashboard** | ATS score rings, resume cards with duplicate/delete, activity log, template catalog |
| **Builder** | 3-column IDE: left dock nav, step editor, live A4 preview with zoom + margin controls |
| **ATS Panel** | Circular score dial, keyword match tags, completeness bars, fix checklists |
| **Export Panel** | PDF/DOCX download, shareable link generator |

---

## 🔄 User Flow

```
Landing Page
    ↓ "Get Started"
Sign Up → JWT session created
    ↓
Dashboard → View / create resumes
    ↓ "Create Resume" or "Edit"
Builder Workspace
    ├── Editor Tab  → Fill Profile, Summary, Experience, Projects, Education, Skills
    ├── Templates   → Switch between 5 ATS-approved layouts
    ├── ATS Tab     → Live score, keyword gaps, fix suggestions
    └── Export Tab  → Download PDF/DOCX, copy share link
```

---

## 🔌 API Reference

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| `POST` | `/api/auth/signup` | ❌ | Register new account |
| `POST` | `/api/auth/login` | ❌ | Login + set cookies |
| `POST` | `/api/auth/logout` | ✅ | Clear session cookies |
| `GET` | `/api/auth/me` | ✅ | Get current user |
| `POST` | `/api/auth/forgot-password` | ❌ | Send password reset |
| `GET` | `/api/resumes` | ✅ | List user's resumes |
| `POST` | `/api/resumes` | ✅ | Create new resume |
| `GET` | `/api/resumes/:id` | ✅ | Get resume by ID |
| `PUT` | `/api/resumes/:id` | ✅ | Update resume |
| `DELETE` | `/api/resumes/:id` | ✅ | Delete resume |
| `POST` | `/api/ai` | ✅ | AI writing actions |
| `POST` | `/api/ats` | ✅ | Run ATS analysis |
| `POST` | `/api/export/pdf` | ✅ | Export as PDF |
| `POST` | `/api/export/doc` | ✅ | Export as Word DOC |
| `GET` | `/api/dashboard` | ✅ | Get dashboard stats |

---

## 🏗️ Architecture Decisions

### Why MongoDB + Embedded Memory Server?
The app uses [mongodb-memory-server](https://github.com/typegoose/mongodb-memory-server) so developers can run the full stack **with zero external dependencies**. In production, swap in any MongoDB Atlas connection string via `MONGODB_URI`.

> **Performance Note**: The embedded MongoDB instance is configured to run fully in-memory (no static `dbPath`), which eliminates Windows lock-file hanging issues during Next.js hot-reloads. Password hashing (bcrypt) was also optimized for faster local signup/login speeds.

### Why JWT in HTTP-only Cookies?
Standard `localStorage` tokens are vulnerable to XSS attacks. HTTP-only cookies prevent JavaScript access, making sessions significantly more secure. The app uses short-lived **access tokens (20 min)** + long-lived **refresh tokens (30 days)** for a smooth UX.

### Why No External AI API by Default?
The AI writing assistant ships with a **rule-based local engine** (`resume-ai.service.ts`) that generates professional summaries, objectives, and skill suggestions without requiring an OpenAI API key. Plug in `OPENAI_API_KEY` to upgrade to GPT-powered output.

### Why Feature-Based Folder Structure?
Each domain (`auth`, `resumes`, `ats`, `export`, `templates`, `dashboard`) is self-contained with its own components, services, validators, and types. This scales cleanly as the product grows and avoids the coupling problems of flat `components/` folders.

---

## 🤝 Contributing

Contributions are welcome! Here's how to get started:

```bash
# Fork the repo, then clone your fork
git clone https://github.com/YOUR_USERNAME/ai-resume-builder.git

# Create a feature branch
git checkout -b feature/your-feature-name

# Make your changes, then commit
git commit -m "feat: add your feature description"

# Push and open a Pull Request
git push origin feature/your-feature-name
```

Please follow the existing code style and run `npm run typecheck && npm run lint` before submitting.

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details.

---

## 👤 Author

**Sparsh**
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [linkedin.com/in/yourprofile](https://linkedin.com/in/yourprofile)

---

<div align="center">

Built with ❤️ using **Next.js 15**, **TypeScript**, **TailwindCSS**, and **MongoDB**

⭐ Star this repo if you found it useful!

</div>
