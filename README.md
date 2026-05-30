# AI Resume Builder

A production-style AI-powered resume builder that helps users create ATS-friendly resumes, improve resume content, preview changes in real time, and export professional resumes.

Repository: [EagleEye-xdata/ai-resume-builder](https://github.com/EagleEye-xdata/ai-resume-builder)

## Objective

Job seekers often struggle to create resumes that are both professional and ATS-compatible. This project solves that problem with a full-stack web application where users can build structured resumes, get AI-style writing suggestions, analyze keyword coverage, track completeness, and export polished documents.

The project is built to feel like a real SaaS product, not a student demo. It includes authentication, backend persistence, dashboard analytics, real-time editing, reusable components, clean feature-based architecture, and responsive UI.

## Key Features

- Signup, login, logout, forgot password flow, and JWT cookie sessions
- Resume CRUD with backend persistence
- Resume sections for personal info, education, skills, experience, certifications, projects, achievements, languages, and social links
- Real-time resume preview
- Autosave to backend
- Section reordering
- Five resume templates:
  - Modern Tech
  - Minimal Professional
  - Corporate
  - Student/Fresher
  - Startup Style
- AI writing assistant:
  - Generate professional summary
  - Generate career objective
  - Improve bullet points
  - Suggest missing skills
  - Rewrite descriptions professionally
- ATS tools:
  - ATS compatibility score
  - Keyword analysis
  - Missing keyword suggestions
  - Resume completeness score
- Dashboard:
  - Resume list
  - Recently edited resumes
  - Template history
  - Analytics/activity
- Export:
  - PDF download
  - DOC download
  - Save resume versions
- Dark mode and light mode
- Loading, empty, and error states
- Fully responsive design

## Tech Stack

### Frontend

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS
- Shadcn-style reusable UI components
- Lucide React icons
- next-themes for dark/light mode

### Backend

- Next.js API routes
- JWT authentication
- HTTP-only cookie sessions
- Service layer separation
- Zod validation

### Database

- MongoDB through Mongoose when `MONGODB_URI` is configured
- Fast server-side development database at `.data/app-db.json` when `MONGODB_URI` is not configured

The fallback database is not browser localStorage. It runs on the backend and keeps the demo fast without downloading MongoDB during evaluation.

## Project Structure

```text
ai-resume-builder/
├── src/
│   ├── app/
│   │   ├── (auth)/
│   │   │   ├── forgot-password/
│   │   │   ├── login/
│   │   │   └── signup/
│   │   ├── api/
│   │   │   ├── ai/
│   │   │   ├── ats/
│   │   │   ├── auth/
│   │   │   ├── dashboard/
│   │   │   ├── drafts/
│   │   │   ├── export/
│   │   │   ├── resumes/
│   │   │   └── templates/
│   │   ├── builder/
│   │   ├── dashboard/
│   │   ├── globals.css
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── layout/
│   │   ├── providers/
│   │   └── ui/
│   ├── features/
│   │   ├── ai/
│   │   ├── ats/
│   │   ├── auth/
│   │   ├── dashboard/
│   │   ├── export/
│   │   ├── resumes/
│   │   └── templates/
│   ├── hooks/
│   ├── lib/
│   ├── server/
│   │   ├── db/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── repositories/
│   │   ├── services/
│   │   └── validators/
│   └── types/
├── docs/
├── public/
├── .env.example
├── components.json
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── tailwind.config.ts
└── tsconfig.json
```

## Setup

### 1. Clone the Repository

```bash
git clone https://github.com/EagleEye-xdata/ai-resume-builder.git
cd ai-resume-builder
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file from the example:

```bash
cp .env.example .env
```

Example:

```env
JWT_ACCESS_SECRET=replace-with-a-long-random-secret
JWT_REFRESH_SECRET=replace-with-a-different-long-random-secret
NEXT_PUBLIC_APP_URL=http://localhost:3000
MONGODB_URI=
OPENAI_API_KEY=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
```

`MONGODB_URI` is optional for local evaluation. If it is blank, the app uses a fast backend file database at `.data/app-db.json`.

To generate strong JWT secrets:

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

### 4. Run for Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### 5. Run Fast Production Demo

Recommended for submission/demo:

```bash
npm run build
npm start
```

Open [http://localhost:3000](http://localhost:3000).

## Available Scripts

```bash
npm run dev        # Start development server
npm run build      # Build production app
npm start          # Start production server
npm run lint       # Run ESLint
npm run typecheck  # Run TypeScript checks
```

## API Overview

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/signup` | Create account |
| POST | `/api/auth/login` | Login |
| POST | `/api/auth/logout` | Logout |
| GET | `/api/auth/me` | Current session user |
| POST | `/api/auth/forgot-password` | Forgot password flow |
| GET | `/api/resumes` | List resumes |
| POST | `/api/resumes` | Create resume |
| GET | `/api/resumes/[id]` | Get resume |
| PUT | `/api/resumes/[id]` | Update resume |
| DELETE | `/api/resumes/[id]` | Delete resume |
| POST | `/api/resumes/[id]/versions` | Save version |
| POST | `/api/ai` | AI writing actions |
| POST | `/api/ats` | ATS analysis |
| POST | `/api/export/pdf` | Export PDF |
| POST | `/api/export/doc` | Export DOC |
| GET | `/api/dashboard` | Dashboard stats |

## Architecture Notes

- Feature-based folder structure keeps business domains isolated.
- Server services separate API routes from persistence logic.
- Zod schemas validate API input.
- Resume builder state is saved through backend APIs, not browser localStorage.
- MongoDB models are included for production database use.
- A fast backend file database is included for smooth local demo and evaluation.

## Verification

The project has been checked with:

```bash
npm run typecheck
npm run lint
npm run build
```

Production demo performance after build:

```text
Server ready: under 1 second
Signup: around 200 ms
Resume create: around 30 ms
Resume list: under 10 ms
```

## Author

Built by EagleEye-xdata.
