import { BrowserRouter, Route, Routes } from 'react-router-dom'
import RootLayout from './layouts/RootLayout'
import AuthPage from './pages/AuthPage'
import AdminCoursesPage from './pages/AdminCoursesPage'
import AdminEnrollmentsPage from './pages/AdminEnrollmentsPage'
import AdminImportPage from './pages/AdminImportPage'
import AdminReportsPage from './pages/AdminReportsPage'
import AdminUsersPage from './pages/AdminUsersPage'
import LandingPage from './pages/LandingPage'
import LecturerCommandCenterPage from './pages/LecturerCommandCenterPage'
import NotFoundPage from './pages/NotFoundPage'
import StaffAttendanceEntryPage from './pages/StaffAttendanceEntryPage'
import StaffCasePage from './pages/StaffCasePage'
import StaffCourseDetailPage from './pages/StaffCourseDetailPage'
import StaffCoursesPage from './pages/StaffCoursesPage'
import StaffGradeEntryPage from './pages/StaffGradeEntryPage'
import StudentCriticalRiskPage from './pages/StudentCriticalRiskPage'
import StudentCoursePage from './pages/StudentCoursePage'
import StudentDeepDivePage from './pages/StudentDeepDivePage'
import StudentHudPage from './pages/StudentHudPage'
import StudentAlertsPage from './pages/StudentAlertsPage'
import StudentMessagesPage from './pages/StudentMessagesPage'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes render full-screen designs (no app chrome) */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/auth" element={<AuthPage />} />

        {/* App routes share a lightweight shell */}
        <Route element={<RootLayout />}>
          {/* Student */}
          <Route path="student">
            <Route path="dashboard" element={<StudentHudPage />} />
            <Route path="courses/:enrollmentId" element={<StudentCoursePage />} />
            <Route path="alerts" element={<StudentAlertsPage />} />
            <Route path="messages" element={<StudentMessagesPage />} />
          </Route>

          {/* Staff (Lecturer/Advisor) */}
          <Route path="staff">
            <Route path="command-center" element={<LecturerCommandCenterPage />} />
            <Route path="courses" element={<StaffCoursesPage />} />
            <Route path="courses/:courseId" element={<StaffCourseDetailPage />} />
            <Route path="courses/:courseId/attendance" element={<StaffAttendanceEntryPage />} />
            <Route path="courses/:courseId/grades" element={<StaffGradeEntryPage />} />
            <Route path="students/:studentId/performance" element={<StudentDeepDivePage />} />

            {/* Demo: stitched 'critical risk' design belongs to staff case view */}
            <Route path="cases/:caseId" element={<StaffCasePage />} />
            <Route path="cases/critical-demo" element={<StudentCriticalRiskPage />} />
          </Route>

          {/* Admin */}
          <Route path="admin">
            <Route path="import" element={<AdminImportPage />} />
            <Route path="users" element={<AdminUsersPage />} />
            <Route path="courses" element={<AdminCoursesPage />} />
            <Route path="enrollments" element={<AdminEnrollmentsPage />} />
            <Route path="reports" element={<AdminReportsPage />} />
          </Route>

          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
