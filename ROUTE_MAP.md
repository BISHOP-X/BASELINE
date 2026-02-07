# Baseline Route Map (from CONTEXT.md)

This project’s stitched HTML designs are **visual references**. Routes below reflect the **actual system requirements** in `CONTEXT.md`.

## Public
- `/` → Landing (stitched: `baseline_landing_page_-_cinematic_immersion`)
- `/auth` → Auth (stitched: `baseline_auth_-_editorial_split-screen`)

## Student
- `/student/dashboard` → Student dashboard / “health gauge” (stitched: `student_dashboard_-_academic_hud`)
- `/student/courses/:enrollmentId` → Per-course monitoring (Attendance + CA + triggers)
- `/student/alerts` → Alert history
- `/student/messages` → Feedback threads with lecturers

## Staff (Lecturer/Advisor)
- `/staff/command-center` → Watchlist + monitoring hub (stitched: `lecturer_command_center_dashboard`)
- `/staff/courses` → Course list
- `/staff/courses/:courseId` → Course detail (enrollments + risk filters)
- `/staff/courses/:courseId/attendance` → Attendance entry (bulk + individual)
- `/staff/courses/:courseId/grades` → CA/grade entry (assignment/test/project)
- `/staff/students/:studentId/performance` → Student deep dive (stitched: `student_performance_deep_dive`)
- `/staff/cases/:caseId` → Intervention case view
- `/staff/cases/critical-demo` → Demo route mapped to the stitched critical screen (stitched: `student_dashboard_-_critical_risk_state`)

## Admin
- `/admin/import` → CSV import (required by pilot constraints)
- `/admin/users` → Provision accounts + roles
- `/admin/courses` → Create courses
- `/admin/enrollments` → Link students ↔ courses
- `/admin/reports` → Export at-risk lists

## Notes
- Some stitched screens include “AI confidence / failure probability” language. `CONTEXT.md` requires deterministic rule-based logic, so those labels should be rewritten to threshold + trigger reasoning.
