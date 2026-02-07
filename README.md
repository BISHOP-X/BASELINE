# Baseline - Academic Early Warning System

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-19.2-61dafb)](https://react.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1-38bdf8)](https://tailwindcss.com/)

> **A PWA-Based Early Warning System for Student Progress Monitoring and Attrition Management**

Baseline shifts academic monitoring from reactive to proactive. Instead of discovering student failure after final exams, it identifies risk **during the semester** by tracking attendance and continuous assessment (CA) scores in real-time, triggering interventions before it's too late.

---

## 🎯 Problem Statement

Students often fail or drop out because academic struggles go unnoticed until final exams, when intervention is no longer viable. **Baseline** acts as a digital "Check Engine Light," aggregating performance metrics and automatically alerting students, lecturers, and administrators when a student drops below critical thresholds.

---

## 🏗️ Project Status

**Current Phase:** Core UI Migration (Phase 1)

✅ **Completed:**
- Tailwind v4 configuration with custom dark theme (glass morphism aesthetic)
- Complete role-based routing structure (Student/Staff/Admin flows)
- Landing page fully migrated from stitched design
- 17 page stubs scaffolded for all required system flows
- Route documentation mapping designs to implementation

🔄 **In Progress:**
- Migrating stitched HTML designs to React components (Student HUD, Auth, Command Center)

⏳ **Pending:**
- Data entry forms (attendance marking, grade input)
- Admin CSV import tool
- Deterministic risk engine implementation
- Supabase integration (auth, database, real-time subscriptions)
- Push notification system

---

## 👥 Primary Users

| Role | Needs |
|------|-------|
| **Students** | Real-time visibility into academic standing to self-correct before failing |
| **Lecturers/Advisors** | Centralized dashboard to identify struggling students without manual calculation |
| **Administrators** | System oversight and aggregate reporting on attrition risks |

---

## 🔑 Core Features

### Student Features
- **Health Gauge Dashboard**: Visual summary of overall academic standing (Safe / At Risk / Critical)
- **Course Monitoring**: Track attendance and CA scores with progress bars for each enrolled course
- **Real-time Alerts**: Push notifications when course status changes to "At Risk"
- **Lecturer Messaging**: Direct feedback channel for flagged courses

### Lecturer Features
- **Course Management**: View assigned courses and enrolled students
- **Data Entry**: Mark attendance (bulk/individual), input scores for assignments/tests/projects
- **Risk Watchlist**: Filtered view of at-risk students within their courses
- **Intervention Tools**: Send nudge notifications or formal warnings to students
- **Feedback Response**: Reply to student queries

### Admin Features
- **System Seeding**: Create courses, provision user accounts, manage enrollments
- **CSV Import**: Bulk upload students and course registrations
- **Reporting**: Export at-risk student lists for departmental review

---

## ⚙️ Risk Engine Logic

**Constraint:** Deterministic **rule-based thresholds** (NOT AI/ML).

### Risk Calculation Triggers
Logic executes whenever a new Performance Record is inserted or updated.

### Threshold Rules ("The Baseline")

#### 1. Attendance Risk
```
Formula: (Count of "Present" / Total Class Sessions) × 100

- Attendance < 75% → Status = At Risk
- Attendance < 60% → Status = Critical
```

#### 2. Academic Risk (Continuous Assessment)
```
Formula: (Sum of Earned CA Scores / Sum of Total Possible CA Scores) × 100

- Average CA < 40% → Status = At Risk
```

### Alerting Logic
- Status change from "Satisfactory" → "At Risk" / "Critical" creates a `Risk Alert` record
- Triggers push/email notification to **Student** and **Course Lecturer**

---

## 🗂️ Data Architecture

### Core Entities

| Entity | Purpose |
|--------|---------|
| **Profiles** | Extends Auth users. Stores `full_name`, `matric_number`, `role` (Student/Lecturer/Admin), `department` |
| **Courses** | `code` (e.g., SENG 401), `title`, `unit_load`, `semester` |
| **Enrollments** | Junction linking Students to Courses. Holds computed `current_risk_status` |
| **Performance Records** | Raw data points (Attendance, CA_Test, Assignment). Stores `score_obtained`, `max_score`, `date` |
| **Risk Alerts** | Generated events. Links to `enrollment_id`, stores `severity` and `trigger_reason` |
| **Feedback** | Threaded messages between Student and Lecturer linked to a Course |

### Relationships
- One Student → Many Enrollments
- One Course → Many Enrollments  
- One Enrollment → Many Performance Records
- One Enrollment → Many Risk Alerts

---

## 🛠️ Tech Stack

### Frontend
- **React 19.2**: UI framework with TypeScript
- **React Router 7**: Nested role-based routing
- **Tailwind v4.1**: CSS framework with custom glass morphism theme
- **Vite 7.2**: Build tool and dev server
- **Material Symbols**: Icon library

### Backend (Planned)
- **Supabase**: PostgreSQL database, authentication, real-time subscriptions, edge functions
- **Row-Level Security (RLS)**:
  - Students: Can only view their own data
  - Lecturers: Can view/edit data for courses they teach
  - Admins: Full access

### PWA Features
- Service worker registration
- Push notification subscriptions
- Offline-first architecture

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ (tested on 18.x, 20.x)
- npm 9+

### Installation

```bash
# Clone repository
git clone https://github.com/BISHOP-X/BASELINE.git
cd BASELINE

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview
```

---

## 📁 Project Structure

```
BASELINE/
├── src/
│   ├── pages/               # Route components
│   │   ├── LandingPage.tsx         # Marketing/onboarding (✅ migrated)
│   │   ├── AuthPage.tsx            # Split-screen login (🔄 stub)
│   │   ├── StudentHudPage.tsx      # Student dashboard (🔄 stub)
│   │   ├── LecturerCommandCenterPage.tsx  # Staff watchlist (🔄 stub)
│   │   └── ...17 other page stubs
│   ├── layouts/
│   │   └── RootLayout.tsx   # Shared nav shell
│   ├── App.tsx              # Route configuration
│   ├── index.css            # Global styles + Tailwind directives
│   └── main.tsx             # React entry point
├── stitch_baseline_landing_page_cinematic_immersion/
│   └── ...6 stitched HTML design references
├── CONTEXT.md               # Product requirements document
├── ROUTE_MAP.md             # Route → design mapping
├── tailwind.config.cjs      # Custom theme configuration
└── package.json
```

---

## 🔒 Security & Privacy

- **Row-Level Security (RLS)** enforces data isolation between roles
- **Students** cannot view other students' grades
- **Lecturers** can only access data for courses they teach
- **Admins** have system-wide oversight
- JWT-based authentication via Supabase Auth
- All grade data is application-local (no external university DB integration)

---

## 🌍 Context & Constraints

### Known Constraints
1. **No University DB Integration**: System DOES NOT connect to official university portal. All data is local.
2. **CSV Import Required**: Bulk upload mechanism needed for 500+ students (manual entry unfeasible).
3. **Mobile-First**: Lightweight data payloads for poor network conditions (Nigeria context).
4. **Bursty Traffic**: High usage during test weeks and grade release periods.

### Pilot Scope
- Accounts pre-provisioned by Admins (student self-signup may come post-pilot)
- Real-time updates via WebSocket subscriptions
- PWA service worker for offline capability

---

## 📊 Route Map

See [ROUTE_MAP.md](ROUTE_MAP.md) for detailed mapping of stitched designs to implementation routes.

### Public Routes
- `/` - Landing page (marketing/onboarding)
- `/auth` - Authentication (student vs staff toggle)

### Student Routes
- `/student/dashboard` - Health gauge HUD
- `/student/courses/:enrollmentId` - Course detail view
- `/student/alerts` - Risk alert history
- `/student/messages` - Lecturer feedback threads

### Staff Routes
- `/staff/command-center` - At-risk student watchlist
- `/staff/courses` - Assigned courses list
- `/staff/courses/:courseId/attendance` - Attendance marking
- `/staff/courses/:courseId/grades` - Grade entry
- `/staff/students/:studentId/performance` - Individual student analytics
- `/staff/cases/:caseId` - Critical risk case management

### Admin Routes
- `/admin/import` - CSV bulk upload
- `/admin/users` - User provisioning
- `/admin/courses` - Course management
- `/admin/enrollments` - Enrollment linking
- `/admin/reports` - Aggregate reporting

---

## 🤝 Contributing

This is a university pilot project. Contribution guidelines will be published post-pilot phase.

---

## 📄 License

[MIT License](LICENSE) - see LICENSE file for details.

---

## 📞 Contact

**Project Lead**: BISHOP-X  
**Repository**: https://github.com/BISHOP-X/BASELINE

For detailed product context, see [CONTEXT.md](CONTEXT.md).
